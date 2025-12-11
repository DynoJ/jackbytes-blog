import spacy
from collections import Counter

nlp = spacy.load("en_core_web_sm")

# Tech terms to always recognize
TECH_TERMS = {
    'javascript', 'typescript', 'python', 'java', 'react', 'vue', 'angular',
    'node', 'nodejs', 'flask', 'django', 'fastapi', 'express', 'nextjs', 'next',
    'mongodb', 'postgres', 'postgresql', 'mysql', 'redis', 'docker', 'kubernetes',
    'aws', 'azure', 'gcp', 'saas', 'api', 'rest', 'graphql', 'git', 'github',
    'tailwind', 'css', 'html', 'sql', 'nosql', 'firebase', 'vercel', 'netlify',
    'webpack', 'vite', 'babel', 'typescript', 'jwt', 'oauth', 'nginx', 'linux',
    'raspberry', 'arduino', 'backend', 'frontend', 'fullstack', 'devops', 'ci/cd'
}

def generate_tags(title, content, min_tags=2, max_tags=5):
    doc = nlp((title + " ") * 3 + content[:1000])
    
    exclude = {'i', 'me', 'my', 'we', 'it', 'this', 'that', 'these', 'those'}
    candidates = []
    
    # Check for tech terms in content
    text_lower = (title + " " + content[:1000]).lower()
    for term in TECH_TERMS:
        if term in text_lower:
            candidates.append(term)
    
    # Named entities (single words only)
    for ent in doc.ents:
        if ent.label_ in ['ORG', 'PRODUCT', 'GPE', 'PERSON', 'TECH']:
            words = ent.text.split()
            if len(words) == 1:
                candidates.append(ent.text)
    
    # Noun chunks - prioritize single words
    for chunk in doc.noun_chunks:
        text = chunk.text.lower()
        words = chunk.text.split()
        
        if len(words) == 1 and text not in exclude and len(text) > 2:
            candidates.append(chunk.text)
    
    # Filter and count
    filtered = [c.lower() for c in candidates if c.lower() not in exclude and len(c) > 2]
    counter = Counter(filtered)
    
    # Get between min and max tags
    num_tags = min(max(len(counter), min_tags), max_tags)
    top_tags = [tag.upper() for tag, _ in counter.most_common(num_tags)]
    
    return top_tags if top_tags else ['TECH']
