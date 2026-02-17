import pandas as pd
import pickle
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report

from preprocess import clean_text


# 1. Load
df = pd.read_csv("dataset/reviews.csv")
df = pd.read_csv("dataset/Dataset-SA.csv")

print("Columns:", df.columns)
print("Rows:", len(df))


# 2. Keep only needed columns
df = df[['review', 'rating']]



# 3. Clean text
# remove missing reviews
df = df.dropna(subset=['review'])

# convert to string (safety)
df['review'] = df['review'].astype(str)

df['review'] = df['review'].apply(clean_text)



# 4. Features + labels
X_text = df['review']
y = df['rating']


# 5. TF-IDF
vectorizer = TfidfVectorizer(max_features=5000)
X = vectorizer.fit_transform(X_text)


# 6. Train-test split (IMPORTANT)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)

# remove duplicates
df.drop_duplicates(subset=['review'], inplace=True)

X_text = df['review']
y = df['rating']

X_train_text, X_test_text, y_train, y_test = train_test_split(
    X_text, y, test_size=0.2, stratify=y, random_state=42
)

vectorizer = TfidfVectorizer(max_features=5000)

X_train = vectorizer.fit_transform(X_train_text)
X_test = vectorizer.transform(X_test_text)



# 7. Train model
model = LogisticRegression()
model.fit(X_train, y_train)


# 8. Evaluate
pred = model.predict(X_test)

print("Accuracy:", accuracy_score(y_test, pred))
print(classification_report(y_test, pred))


# 9. Save
pickle.dump(model, open("model/model.pkl", "wb"))
pickle.dump(vectorizer, open("model/vectorizer.pkl", "wb"))

print("Model saved ✅")
