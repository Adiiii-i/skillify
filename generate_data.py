import json
import os

taxonomy = [
    # Languages
    {"canonical": "python", "aliases": ["py", "python3"], "category": "language", "implies": []},
    {"canonical": "java", "aliases": ["core java", "java 8", "java 11"], "category": "language", "implies": []},
    {"canonical": "go", "aliases": ["golang"], "category": "language", "implies": []},
    {"canonical": "javascript", "aliases": ["js", "ecmascript", "es6"], "category": "language", "implies": []},
    {"canonical": "typescript", "aliases": ["ts"], "category": "language", "implies": ["javascript"]},
    {"canonical": "c++", "aliases": ["cpp", "cxx"], "category": "language", "implies": ["c"]},
    {"canonical": "c", "aliases": ["clang"], "category": "language", "implies": []},
    {"canonical": "c#", "aliases": ["csharp", ".net"], "category": "language", "implies": []},
    {"canonical": "rust", "aliases": ["rs"], "category": "language", "implies": []},
    {"canonical": "swift", "aliases": [], "category": "language", "implies": []},
    {"canonical": "ruby", "aliases": [], "category": "language", "implies": []},
    {"canonical": "php", "aliases": [], "category": "language", "implies": []},
    
    # Backend Frameworks
    {"canonical": "fastapi", "aliases": ["fast api"], "category": "backend", "implies": ["python"]},
    {"canonical": "django", "aliases": [], "category": "backend", "implies": ["python"]},
    {"canonical": "flask", "aliases": [], "category": "backend", "implies": ["python"]},
    {"canonical": "spring boot", "aliases": ["spring", "springboot"], "category": "backend", "implies": ["java"]},
    {"canonical": "express.js", "aliases": ["express", "expressjs"], "category": "backend", "implies": ["javascript", "node.js"]},
    {"canonical": "node.js", "aliases": ["nodejs", "node"], "category": "backend", "implies": ["javascript"]},
    {"canonical": "nestjs", "aliases": ["nest"], "category": "backend", "implies": ["typescript", "node.js"]},
    {"canonical": "ruby on rails", "aliases": ["rails", "ror"], "category": "backend", "implies": ["ruby"]},
    {"canonical": "asp.net core", "aliases": ["asp.net", "dotnet core"], "category": "backend", "implies": ["c#"]},
    
    # Frontend
    {"canonical": "react", "aliases": ["react.js", "reactjs", "react js"], "category": "frontend", "implies": ["javascript"]},
    {"canonical": "angular", "aliases": ["angularjs", "angular.js"], "category": "frontend", "implies": ["typescript"]},
    {"canonical": "vue.js", "aliases": ["vue", "vuejs"], "category": "frontend", "implies": ["javascript"]},
    {"canonical": "next.js", "aliases": ["nextjs", "next"], "category": "frontend", "implies": ["react", "javascript"]},
    {"canonical": "html", "aliases": ["html5"], "category": "frontend", "implies": []},
    {"canonical": "css", "aliases": ["css3"], "category": "frontend", "implies": []},
    {"canonical": "tailwind css", "aliases": ["tailwind", "tailwindcss"], "category": "frontend", "implies": ["css"]},
    
    # Databases
    {"canonical": "postgresql", "aliases": ["postgres", "psql"], "category": "database", "implies": ["sql"]},
    {"canonical": "mysql", "aliases": [], "category": "database", "implies": ["sql"]},
    {"canonical": "sql server", "aliases": ["mssql", "microsoft sql server"], "category": "database", "implies": ["sql"]},
    {"canonical": "sqlite", "aliases": [], "category": "database", "implies": ["sql"]},
    {"canonical": "mongodb", "aliases": ["mongo"], "category": "database", "implies": ["nosql"]},
    {"canonical": "cassandra", "aliases": ["apache cassandra"], "category": "database", "implies": ["nosql"]},
    {"canonical": "redis", "aliases": [], "category": "database", "implies": ["nosql"]},
    {"canonical": "elasticsearch", "aliases": ["elastic search"], "category": "database", "implies": ["nosql"]},
    {"canonical": "dynamodb", "aliases": [], "category": "database", "implies": ["nosql", "aws"]},
    {"canonical": "sql", "aliases": [], "category": "database", "implies": []},
    {"canonical": "nosql", "aliases": [], "category": "database", "implies": []},
    
    # DevOps & Cloud
    {"canonical": "docker", "aliases": ["docker compose", "containerization"], "category": "devops", "implies": []},
    {"canonical": "kubernetes", "aliases": ["k8s"], "category": "devops", "implies": ["docker"]},
    {"canonical": "aws", "aliases": ["amazon web services"], "category": "cloud", "implies": []},
    {"canonical": "gcp", "aliases": ["google cloud", "google cloud platform"], "category": "cloud", "implies": []},
    {"canonical": "azure", "aliases": ["microsoft azure"], "category": "cloud", "implies": []},
    {"canonical": "oci", "aliases": ["oracle cloud"], "category": "cloud", "implies": []},
    {"canonical": "terraform", "aliases": ["tf"], "category": "devops", "implies": []},
    {"canonical": "ansible", "aliases": [], "category": "devops", "implies": []},
    {"canonical": "jenkins", "aliases": [], "category": "devops", "implies": ["ci/cd"]},
    {"canonical": "github actions", "aliases": ["gh actions"], "category": "devops", "implies": ["ci/cd"]},
    {"canonical": "ci/cd", "aliases": ["continuous integration", "continuous deployment"], "category": "devops", "implies": []},
    {"canonical": "linux", "aliases": ["ubuntu", "debian", "centos"], "category": "devops", "implies": []},
    {"canonical": "bash", "aliases": ["shell script", "shell scripting", "sh", "zsh"], "category": "devops", "implies": ["linux"]},
    
    # Messaging & Auth
    {"canonical": "kafka", "aliases": ["apache kafka"], "category": "messaging", "implies": []},
    {"canonical": "rabbitmq", "aliases": ["rabbit mq"], "category": "messaging", "implies": []},
    {"canonical": "grpc", "aliases": [], "category": "messaging", "implies": []},
    {"canonical": "graphql", "aliases": ["gql"], "category": "messaging", "implies": []},
    {"canonical": "rest", "aliases": ["restful api", "rest api", "rest apis", "restful apis"], "category": "messaging", "implies": []},
    {"canonical": "jwt", "aliases": ["json web token"], "category": "auth", "implies": []},
    {"canonical": "oauth", "aliases": ["oauth2", "oauth 2.0"], "category": "auth", "implies": []},
    
    # Tools & Testing
    {"canonical": "git", "aliases": ["github", "gitlab", "bitbucket", "version control"], "category": "tools", "implies": []},
    {"canonical": "jira", "aliases": [], "category": "tools", "implies": []},
    {"canonical": "pytest", "aliases": [], "category": "testing", "implies": ["python"]},
    {"canonical": "jest", "aliases": [], "category": "testing", "implies": ["javascript"]},
    {"canonical": "selenium", "aliases": [], "category": "testing", "implies": []},
    {"canonical": "tdd", "aliases": ["test driven development"], "category": "testing", "implies": []}
]

role_profiles = {
    "Backend Engineer": {
        "junior": {"must": ["python", "sql", "git"], "nice": ["docker", "fastapi"]},
        "mid": {"must": ["python", "fastapi", "sql", "docker", "rest"], "nice": ["kubernetes", "aws", "kafka", "ci/cd"]},
        "senior": {"must": ["python", "fastapi", "postgresql", "docker", "kubernetes", "aws", "system design"], "nice": ["kafka", "terraform", "grpc"]}
    },
    "Frontend Engineer": {
        "junior": {"must": ["html", "css", "javascript", "react"], "nice": ["git", "tailwind css"]},
        "mid": {"must": ["javascript", "react", "typescript", "git", "css"], "nice": ["next.js", "ci/cd", "jest"]},
        "senior": {"must": ["javascript", "react", "typescript", "next.js", "system design"], "nice": ["aws", "docker"]}
    },
    "Full Stack Engineer": {
        "junior": {"must": ["javascript", "react", "node.js", "sql"], "nice": ["git", "html"]},
        "mid": {"must": ["javascript", "react", "node.js", "postgresql", "docker", "git"], "nice": ["aws", "typescript", "ci/cd"]},
        "senior": {"must": ["typescript", "react", "node.js", "postgresql", "docker", "kubernetes", "aws"], "nice": ["terraform", "kafka"]}
    }
}

os.makedirs("backend/app/data", exist_ok=True)
with open("backend/app/data/skill_taxonomy.json", "w") as f:
    json.dump(taxonomy, f, indent=2)

with open("backend/app/data/role_profiles.json", "w") as f:
    json.dump(role_profiles, f, indent=2)

print("Generated taxonomy and profiles.")
