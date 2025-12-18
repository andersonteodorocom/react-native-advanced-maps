# Places Backend API

API REST para gerenciamento de lugares.

## Instalação

```bash
npm install
```

## Executar

```bash
npm start
```

Para desenvolvimento com auto-reload:
```bash
npm run dev
```

## Endpoints

- `GET /api/places` - Lista todos os lugares
- `GET /api/places/:lat/:lng` - Busca um lugar específico
- `POST /api/places` - Cria ou atualiza um lugar
- `DELETE /api/places/:lat/:lng` - Remove um lugar
- `GET /health` - Health check

## Estrutura de Dados

```json
{
  "latitude": number,
  "longitude": number,
  "name": string,
  "description": string (opcional)
}
```

## Porta

O servidor roda na porta 3000 por padrão.
