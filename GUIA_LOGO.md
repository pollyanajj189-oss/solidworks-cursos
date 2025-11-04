# 🎨 Guia da Logo - M. Projetos

## ✅ Logo Configurada com Sucesso!

A logo "M. PROJETOS" foi configurada como logo principal do site em todos os lugares.

---

## 📁 Arquivos Criados

### Pasta: `client/public/`

```
client/public/
├── logo.png          # Logo original (alta resolução)
├── logo-512.png      # Logo 512x512 (PWA)
├── logo-192.png      # Logo 192x192 (PWA)
├── favicon.ico       # Favicon 32x32 (ícone do navegador)
└── manifest.json     # Configuração PWA
```

---

## 🎯 Onde a Logo Aparece

### 1. **Favicon (Aba do Navegador)**
- Arquivo: `favicon.ico`
- Tamanho: 32x32 pixels
- Aparece na aba do navegador

### 2. **Painel Administrativo**
- Arquivo: `logo.png`
- Local: Menu lateral do admin
- Aparece ao lado do nome "M. Projetos"

### 3. **Página de Login**
- Arquivo: `logo.png`
- Local: Tela de login do admin
- Aparece centralizada

### 4. **PWA (Progressive Web App)**
- Arquivos: `logo-192.png` e `logo-512.png`
- Local: Quando instalar como app
- Aparece como ícone do app

### 5. **Redes Sociais (Open Graph)**
- Arquivo: `logo-512.png`
- Local: Quando compartilhar link
- Aparece como preview

---

## 🔧 Configurações Aplicadas

### 1. Arquivo `client/src/const.ts`

```typescript
export const APP_TITLE = "M. Projetos";
export const APP_LOGO = "/logo.png";
```

### 2. Arquivo `client/index.html`

```html
<!-- Favicon -->
<link rel="icon" href="/favicon.ico" />
<link rel="icon" sizes="192x192" href="/logo-192.png" />
<link rel="apple-touch-icon" href="/logo-192.png" />

<!-- PWA -->
<link rel="manifest" href="/manifest.json" />

<!-- SEO -->
<title>M. Projetos - Cursos e Consultorias</title>
<meta property="og:image" content="/logo-512.png" />
```

### 3. Arquivo `client/public/manifest.json`

```json
{
  "name": "M. Projetos - Cursos e Consultorias",
  "short_name": "M. Projetos",
  "icons": [
    { "src": "/logo-192.png", "sizes": "192x192" },
    { "src": "/logo-512.png", "sizes": "512x512" }
  ]
}
```

---

## 🎨 Especificações da Logo

### Cores
- **Principal**: Verde escuro (#2C5F5D aproximadamente)
- **Texto**: Preto (#000000)
- **Fundo**: Transparente

### Formato
- **Tipo**: Vertical
- **Elementos**: 
  - Símbolo "M." estilizado no topo
  - Texto "PROJETOS" embaixo
- **Estilo**: Moderno, geométrico, profissional

### Tamanhos Disponíveis
- **Original**: Alta resolução (para impressão)
- **512x512**: Para PWA e redes sociais
- **192x192**: Para PWA e dispositivos móveis
- **32x32**: Para favicon

---

## 🔄 Como Atualizar a Logo no Futuro

### Opção 1: Substituir Arquivos

1. Prepare a nova logo em PNG de alta resolução
2. Substitua os arquivos em `client/public/`:
   ```bash
   # Copie sua nova logo
   cp nova-logo.png client/public/logo.png
   
   # Recrie as versões otimizadas
   cd client/public
   python3 << 'EOF'
   from PIL import Image
   
   logo = Image.open('logo.png')
   
   # 512x512
   logo_512 = logo.copy()
   logo_512.thumbnail((512, 512), Image.Resampling.LANCZOS)
   canvas = Image.new('RGBA', (512, 512), (0, 0, 0, 0))
   x, y = (512 - logo_512.width) // 2, (512 - logo_512.height) // 2
   canvas.paste(logo_512, (x, y), logo_512)
   canvas.save('logo-512.png')
   
   # 192x192
   logo_192 = logo.copy()
   logo_192.thumbnail((192, 192), Image.Resampling.LANCZOS)
   canvas = Image.new('RGBA', (192, 192), (0, 0, 0, 0))
   x, y = (192 - logo_192.width) // 2, (192 - logo_192.height) // 2
   canvas.paste(logo_192, (x, y), logo_192)
   canvas.save('logo-192.png')
   
   # Favicon
   favicon = logo.copy()
   favicon.thumbnail((32, 32), Image.Resampling.LANCZOS)
   favicon.save('favicon.ico', format='ICO')
   EOF
   ```

3. Faça commit e push:
   ```bash
   git add client/public/
   git commit -m "Atualizar logo"
   git push
   ```

### Opção 2: Usar Variável de Ambiente

No Render, adicione:
```
VITE_APP_LOGO=https://url-da-sua-logo.com/logo.png
```

---

## 🌐 Testando a Logo

### No Desenvolvimento Local

```bash
cd solidworks-cursos
pnpm dev
```

Acesse:
- **Site**: http://localhost:3000
- **Admin**: http://localhost:3000/admin

Verifique:
- [ ] Favicon aparece na aba
- [ ] Logo aparece no menu do admin
- [ ] Logo aparece na página de login

### Em Produção (Render)

Após fazer deploy:
- [ ] Favicon aparece na aba
- [ ] Logo aparece no painel admin
- [ ] Logo aparece ao compartilhar link
- [ ] Logo aparece ao instalar como PWA

---

## 📱 PWA (Progressive Web App)

Com a logo configurada, seu site pode ser instalado como app!

### Como Instalar

**No Chrome (Desktop):**
1. Acesse o site
2. Clique no ícone de instalação na barra de endereço
3. Clique em "Instalar"
4. O app abrirá em janela própria com sua logo

**No Chrome (Mobile):**
1. Acesse o site
2. Menu → "Adicionar à tela inicial"
3. O ícone com sua logo aparecerá na tela inicial

---

## 🎨 Dicas de Design

### Quando Usar Cada Versão

**logo.png (Original)**
- Painel administrativo
- Página de login
- Impressão
- Materiais de alta qualidade

**logo-512.png**
- Redes sociais (Facebook, Twitter, LinkedIn)
- Preview de links
- App instalado (ícone grande)

**logo-192.png**
- App instalado (ícone médio)
- Dispositivos móveis
- Tela inicial do celular

**favicon.ico**
- Aba do navegador
- Favoritos
- Histórico

---

## ✅ Checklist de Verificação

Após configurar a logo:

- [x] Logo original em `client/public/logo.png`
- [x] Versão 512x512 criada
- [x] Versão 192x192 criada
- [x] Favicon criado
- [x] Manifest.json configurado
- [x] index.html atualizado
- [x] const.ts atualizado
- [x] TypeScript compilando sem erros
- [ ] Testado em desenvolvimento local
- [ ] Testado em produção
- [ ] Favicon aparecendo corretamente
- [ ] Logo no admin funcionando
- [ ] PWA instalável

---

## 🚀 Próximos Passos

1. **Fazer Commit**
   ```bash
   git add .
   git commit -m "Adicionar logo M. Projetos"
   git push
   ```

2. **Deploy Automático**
   - O Render detectará as mudanças
   - Fará deploy automaticamente
   - Em ~5 minutos a logo estará no ar

3. **Verificar**
   - Acesse seu site
   - Verifique se a logo aparece
   - Teste em diferentes dispositivos

---

## 📞 Suporte

Se a logo não aparecer:

1. **Limpe o cache do navegador**
   - Ctrl+Shift+R (Windows/Linux)
   - Cmd+Shift+R (Mac)

2. **Verifique os arquivos**
   ```bash
   ls -lh client/public/
   # Deve mostrar: logo.png, logo-512.png, logo-192.png, favicon.ico
   ```

3. **Verifique o build**
   ```bash
   pnpm build
   # Deve compilar sem erros
   ```

4. **Verifique os logs do Render**
   - Vá em "Logs" no painel do Render
   - Procure por erros relacionados a arquivos

---

**Logo configurada com sucesso!** 🎉

**Data**: 04/11/2025  
**Versão**: 1.0.0  
**Status**: ✅ COMPLETO
