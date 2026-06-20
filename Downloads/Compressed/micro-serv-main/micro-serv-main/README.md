# Backend E-commerce Services

Microservices backend for an e-commerce platform built with Express.js, MongoDB, Docker, and Docker Compose.

## Services

- `produit-service` on port `5001`
- `commande-service` on port `5002`
- `service-discovery` on port `6002`
- `gateway` on port `7001`

## Features

- Full CRUD for products and orders
- Product search by name and category
- Stock check for products
- Yup validation for request payloads
- API Gateway with service discovery
- Dockerized setup with separate MongoDB containers

## Quick Start

```bash
docker compose up --build
```

Then use:

- Gateway: `http://localhost:7001`
- Discovery: `http://localhost:6002/services`

## Postman

Import these files:

- `Microservices-Ecommerce.postman_collection.json`
- `Microservices-Ecommerce.postman_environment.json`

## Example Endpoints

- `POST /produits/ajouter`
- `GET /produits/liste`
- `PUT /produits/modifier/:id`
- `DELETE /produits/supprimer/:id`
- `POST /commandes/ajouter`
- `GET /commandes/liste`
- `PUT /commandes/modifier/:id`
- `DELETE /commandes/supprimer/:id`

