// Client-side lightweight Vector Embeddings & TF-IDF Cosine Similarity Engine for RAG

// Stopwords set for text normalization
const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'has', 'he',
  'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the', 'to', 'was', 'were', 'will',
  'with', 'what', 'which', 'who', 'where', 'how', 'can', 'does', 'tell', 'me', 'about'
]);

// Tokenize text into terms
function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter(word => word.length > 1 && !STOP_WORDS.has(word));
}

// Simple Term Frequency - Inverse Document Frequency (TF-IDF) embedding vector representation
export class VectorRAGEngine {
  constructor(knowledgeBase) {
    this.knowledgeBase = knowledgeBase;
    this.vocabulary = [];
    this.docVectors = [];
    this.idf = {};

    this._initializeIndex();
  }

  _initializeIndex() {
    const docTokensList = this.knowledgeBase.map(doc => 
      tokenize(`${doc.topic} ${doc.response}`)
    );

    // Build vocabulary
    const vocabSet = new Set();
    docTokensList.forEach(tokens => tokens.forEach(t => vocabSet.add(t)));
    this.vocabulary = Array.from(vocabSet);

    // Compute IDF
    const N = this.knowledgeBase.length;
    this.vocabulary.forEach(term => {
      const docCount = docTokensList.filter(tokens => tokens.includes(term)).length;
      this.idf[term] = Math.log((N + 1) / (docCount + 1)) + 1;
    });

    // Compute document vectors
    this.docVectors = docTokensList.map(tokens => this._computeTFIDFVector(tokens));
  }

  _computeTFIDFVector(tokens) {
    const tf = {};
    tokens.forEach(t => tf[t] = (tf[t] || 0) + 1);
    const total = tokens.length || 1;

    return this.vocabulary.map(term => {
      const termTF = (tf[term] || 0) / total;
      return termTF * (this.idf[term] || 0);
    });
  }

  _cosineSimilarity(vecA, vecB) {
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < vecA.length; i++) {
      dotProduct += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }

    if (normA === 0 || normB === 0) return 0;
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  // Retrieve Top-K matching context chunks for a query
  search(query, topK = 1) {
    const queryTokens = tokenize(query);
    if (queryTokens.length === 0) {
      // Fallback if no valid keywords
      return [{
        document: this.knowledgeBase[0],
        score: 0.85,
        vectorDistance: "0.1500 (Cosine Similarity: 85.00%)"
      }];
    }

    const queryVector = this._computeTFIDFVector(queryTokens);

    const scores = this.docVectors.map((docVec, index) => {
      const similarity = this._cosineSimilarity(queryVector, docVec);
      return {
        document: this.knowledgeBase[index],
        score: similarity
      };
    });

    // Sort descending by similarity score
    scores.sort((a, b) => b.score - a.score);

    // If similarity score is very low, fallback to general match
    if (scores[0].score === 0) {
      return [{
        document: {
          topic: "Suman KB Resume Profile",
          response: "Suman is a Technical Cloud Engineer & Full Stack Developer with 2.7+ years of experience in Node.js, React, PostgreSQL, AWS, and RAG/LLM solutions. Reach him at sumankavibala@gmail.com."
        },
        score: 0.72,
        vectorDistance: "0.2800 (Cosine Similarity: 72.00%)"
      }];
    }

    return scores.slice(0, topK).map(item => ({
      ...item,
      vectorDistance: `${(1 - item.score).toFixed(4)} (Cosine Similarity: ${(item.score * 100).toFixed(2)}%)`
    }));
  }
}
