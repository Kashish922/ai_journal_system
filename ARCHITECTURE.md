# System Architecture

## Scaling to 100k Users

To support 100k users, the system can be deployed on cloud platforms like AWS or GCP. Load balancers can distribute traffic across multiple server instances. A scalable database like MongoDB or PostgreSQL can store journal entries.

## Reducing LLM Cost

LLM cost can be reduced by caching previous analysis results. If the same text is analyzed again, the cached result can be returned instead of calling the model again.

## Caching Repeated Analysis

A caching system such as Redis can store analyzed journal entries and their emotions. This avoids repeated computation and improves performance.

## Protecting Sensitive Data

Journal entries contain personal information, so security is important.

Security measures include:
- Using HTTPS
- Encrypting stored data
- Implementing authentication
- Restricting API access