# Places App - React Native Expo

Aplicativo de gerenciamento de locais favoritos com mapa interativo, lista e câmera para captura de fotos.

## 👥 Integrantes

- **Marivaldo**
- **Murilo**
- **Jonathan**
- **Anderson**

## 👨‍🏫 Professor

**Uedson Reis**

## 📋 Trabalho - Requisitos Implementados

### ✅ Funcionalidades Desenvolvidas

1. **Adicionar botão para chamar a Câmera do dispositivo**
   - Botão "📷 Tirar Foto" implementado na tela de cadastro
   - Solicitação automática de permissões de câmera
   - Integração com câmera nativa via `expo-image-picker`

2. **Exibir foto na tela de cadastro**
   - Preview da foto após captura (200x150px)
   - Exibição condicional: foto aparece somente se capturada
   - Interface responsiva e estilizada

3. **Salvar imagem junto com o local**
   - Apenas 1 imagem por local (conforme especificado)
   - URI da imagem salva no AsyncStorage
   - Persistência dos dados localmente
   - Miniatura (60x60px) exibida na lista de locais

## 🚀 Tecnologias Utilizadas

- **React Native** 0.81.5
- **Expo** ~54.0
- **TypeScript** ~5.9.2
- **React Navigation** 7.x
- **expo-location** - Geolocalização
- **expo-image-picker** - Captura de fotos
- **react-native-maps** - Visualização de mapas
- **AsyncStorage** - Armazenamento local

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Iniciar o projeto
npm start
```

## 📱 Como Usar

### No Celular (Expo Go)
1. Instale o **Expo Go** no seu dispositivo
2. Execute `npm start` no terminal
3. Escaneie o QR Code que aparecer
4. O app será carregado no Expo Go

### Funcionalidades do App

#### 🗺️ Mapa
- Visualize sua localização atual
- Toque longo (segure) no mapa para adicionar novo local
- Marcadores mostram locais salvos
- Toque no marcador para editar

#### 📋 Lista
- Veja todos os locais salvos
- Miniaturas das fotos ao lado de cada local
- Toque no item para editar

#### 📝 Cadastro/Edição de Local
- Preencha nome e descrição
- **📷 Tire uma foto** do local
- Visualize o preview da foto
- Salve ou remova o local

#### 📸 Captura de Foto
1. Clique no botão "📷 Tirar Foto"
2. Permita o acesso à câmera (solicitado na primeira vez)
3. Tire a foto
4. Ajuste/recorte se necessário
5. A foto aparece automaticamente na tela
6. Clique em "Salvar" para guardar tudo junto

## 🔧 Backend (Opcional)

Um backend REST API está disponível em `/backend` para demonstração:

```bash
# Entrar na pasta do backend
cd backend

# Instalar dependências
npm install

# Iniciar servidor (porta 3001)
npm start
```

**Endpoints disponíveis:**
- `GET /api/places` - Listar todos os lugares
- `POST /api/places` - Criar/atualizar lugar
- `DELETE /api/places/:lat/:lng` - Remover lugar
- `GET /health` - Health check

## 📂 Estrutura do Projeto

```
places_expo_full10/
├── src/
│   ├── models.ts              # Interfaces TypeScript
│   ├── pages/
│   │   ├── Map.tsx           # Tela do mapa
│   │   ├── List.tsx          # Lista de locais
│   │   └── Place.tsx         # Cadastro/edição (com câmera)
│   └── services/
│       └── place.repo.ts     # Persistência de dados
├── backend/                   # API REST (Node + Express)
├── assets/                    # Ícones e imagens
├── App.tsx                   # Componente raiz
├── app.json                  # Configurações Expo
└── package.json              # Dependências

```

## 🔐 Permissões Necessárias

### Android
- `ACCESS_FINE_LOCATION` - Localização precisa
- `ACCESS_COARSE_LOCATION` - Localização aproximada
- `CAMERA` - Acesso à câmera

### iOS
- `NSLocationWhenInUseUsageDescription` - Localização em uso
- `NSCameraUsageDescription` - Acesso à câmera

## 📸 Screenshots

### Tela do Mapa
- Visualização de locais com marcadores
- Localização do usuário em tempo real

### Tela de Cadastro
- Campos para nome e descrição
- **Botão de câmera integrado**
- **Preview da foto capturada**
- Coordenadas do local

### Tela de Lista
- Lista completa de locais
- **Miniaturas das fotos**
- Layout organizado e responsivo

## 🎯 Implementação da Câmera

### Arquivos Modificados
- `src/models.ts` - Adicionado campo `image?: string`
- `src/pages/Place.tsx` - Botão, captura e preview de foto
- `src/pages/List.tsx` - Exibição de miniaturas
- `app.json` - Permissões de câmera
- `backend/server.js` - Suporte a imagens na API

### Código Principal (Place.tsx)

```typescript
// Função para abrir câmera
async function openCamera() {
    const { status } = await ImagePicker.requestCameraPermissionsAsync()
    if (status !== 'granted') {
        Alert.alert('Permissão negada')
        return
    }
    
    const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.7,
    })
    
    if (!result.canceled) {
        setImage(result.assets[0].uri)
    }
}

// Salvar com imagem
function savePlace() {
    const place = { name, description, image, latitude, longitude }
    placeRepo.save(place).then(() => navigation.goBack())
}
```

## 📄 Licença

Este projeto foi desenvolvido para fins acadêmicos.

---

**Desenvolvido por:** Marivaldo, Murilo, Jonathan e Anderson  
**Disciplina:** Desenvolvimento Mobile  
**Professor:** Uedson Reis  
**Ano:** 2025
