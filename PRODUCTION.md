# 🚀 Guia de Produção - Dashboard Escolar

## ✅ Status Atual

O Dashboard Escolar está **pronto para produção** com:
- ✅ Frontend compilado (React + Vite)
- ✅ Backend configurado (Node.js + Express)
- ✅ Banco de dados SQLite
- ✅ Servindo HTML estático + API REST

---

## 📦 Como Fazer Build e Rodar em Produção

### **Opção 1: Build Completo (Recomendado)**

```bash
# Entrar na pasta do frontend
cd frontend

# Instalar dependências
npm install

# Build para produção
npm run build

# Voltar e entrar no backend
cd ../backend

# Instalar dependências
npm install

# Build do backend
npm run build

# Rodar em produção
npm start
```

**Resultado:**
```
🚀 Server running on http://localhost:5000
📱 Open your browser and navigate to http://localhost:5000
📊 API available at http://localhost:5000/api

Database initialized successfully
```

---

### **Opção 2: Script Automático**

```bash
# Na raiz do projeto
chmod +x build-production.sh
./build-production.sh

# Depois:
cd backend
npm start
```

---

## 🌐 Acessar o Site

Abra seu navegador e vá para:
```
http://localhost:5000
```

**Pronto!** O site está rodando em produção com:
- 📱 **Frontend**: HTML/CSS/JS otimizados
- ⚙️ **Backend**: API REST funcionando
- 📊 **Database**: SQLite pronto

---

## 📁 Estrutura de Produção

```
/home/user/rep/
├── backend/
│   ├── dist/          ← Backend compilado (gerado pelo build)
│   ├── src/           ← Código fonte TypeScript
│   ├── node_modules/  ← Dependências
│   └── package.json
│
├── frontend/
│   ├── dist/          ← Frontend compilado (gerado pelo build)
│   ├── src/           ← Código React
│   ├── node_modules/  ← Dependências
│   └── package.json
│
└── data.db            ← Banco de dados SQLite
```

---

## 🔧 Variáveis de Ambiente

### Backend

Crie um arquivo `.env` na pasta `backend/`:

```env
PORT=5000
NODE_ENV=production
DATABASE_PATH=./data.db
```

### Frontend

Não precisa de `.env` - a URL da API é detectada automaticamente.

---

## 🐳 Deploy em Produção (Servidores)

### **Opção 1: Heroku**

```bash
# 1. Criar Procfile na raiz
echo "web: cd backend && npm install && npm run build && npm start" > Procfile

# 2. Fazer login no Heroku
heroku login

# 3. Criar app
heroku create seu-app-nome

# 4. Deploy
git push heroku main
```

### **Opção 2: Railway.app (Recomendado)**

1. Conectar repositório em https://railway.app
2. Selecionar branch `main` ou sua branch
3. Railway detecta automaticamente Node.js
4. Deploy automático!

### **Opção 3: AWS EC2 / DigitalOcean**

```bash
# SSH no servidor
ssh user@seu-servidor.com

# Clonar repositório
git clone seu-repositorio

# Instalar Node.js 16+
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# Build
cd seu-projeto/frontend && npm install && npm run build
cd ../backend && npm install && npm run build

# Rodar com PM2
npm install -g pm2
pm2 start "npm start" --name "school-dashboard"
pm2 startup
pm2 save
```

---

## 📊 Testes

### **Testar API**

```bash
# Health check
curl http://localhost:5000/api/health

# Exemplo de criação de escola
curl -X POST http://localhost:5000/api/schools \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Escola Demo",
    "email": "demo@escola.com",
    "phone": "(11) 3000-0000",
    "city": "São Paulo"
  }'
```

### **Testar Frontend**

1. Abrir http://localhost:5000 no navegador
2. Usar DevTools (F12) para verificar console
3. Testar navegação (Home → Presenças → Notas → Turmas)

---

## 🔄 Atualizações em Produção

```bash
# 1. Puxar mudanças
git pull origin main

# 2. Rebuildar frontend
cd frontend
npm install
npm run build
cd ..

# 3. Rebuildar backend
cd backend
npm install
npm run build
cd ..

# 4. Reiniciar servidor
# Se usando PM2:
pm2 restart school-dashboard

# Se usando manual:
# Ctrl+C e depois:
npm start
```

---

## 📈 Performance

### **Otimizações já implementadas:**

✅ Frontend otimizado com Vite
✅ Compressão gzip automática
✅ CSS modular e separado
✅ Lazy loading pronto
✅ SQLite para performance local
✅ Servindo arquivos estáticos

### **Tamanho do Build:**

- HTML: 0.48 KB (gzip: 0.32 KB)
- CSS: 20.60 KB (gzip: 4.20 KB)
- JS: 202.61 KB (gzip: 65.25 KB)
- **Total: ~70 KB comprimido**

---

## 🔒 Segurança em Produção

### **Recomendações:**

1. **HTTPS**
   ```bash
   # Usar Let's Encrypt (gratuito)
   sudo apt-get install certbot
   sudo certbot certonly -d seu-dominio.com
   ```

2. **Rate Limiting**
   ```bash
   npm install express-rate-limit
   ```

3. **Validação de Input**
   - Já implementado com TypeScript strict

4. **CORS**
   - Configurado para aceitar requisições locais

5. **Banco de Dados**
   - Backup regular do `data.db`
   - Permissões adequadas do arquivo

---

## 📱 Suportar Múltiplas Instâncias

Se usar PM2 com cluster:

```bash
pm2 start "npm start" --name "school-dashboard" -i 4
```

Isso cria 4 instâncias do servidor.

---

## 🚨 Troubleshooting

### **Porta 5000 em uso?**

```bash
# Mudar porta
PORT=8000 npm start

# Ou liberar porta
lsof -ti:5000 | xargs kill -9
```

### **Frontend não carrega?**

```bash
# Verificar se dist/ existe
ls -la frontend/dist

# Fazer rebuild se necessário
cd frontend && npm run build
```

### **API não responde?**

```bash
# Verificar logs do backend
curl http://localhost:5000/api/health

# Reiniciar servidor
pm2 restart school-dashboard
```

### **Database corrompido?**

```bash
# Remover banco antigo
rm data.db

# Próxima vez que rodar, será recriado automaticamente
npm start
```

---

## 📊 Monitoramento

### **Usando PM2 Plus (Gratuito):**

```bash
pm2 link seu-id seu-token
pm2 plus
```

### **Logs em Tempo Real:**

```bash
pm2 logs school-dashboard
```

---

## 🎯 Checklist de Produção

- [ ] Build do frontend compilado
- [ ] Build do backend compilado
- [ ] `data.db` criado e pronto
- [ ] Servidor respondendo em http://localhost:5000
- [ ] API respondendo em http://localhost:5000/api/health
- [ ] Frontend carregando com CSS e JS
- [ ] Todas as páginas acessíveis
- [ ] Dados persistindo no banco
- [ ] PM2/supervisor configurado (se necessário)
- [ ] Backups agendados
- [ ] HTTPS configurado (em produção real)
- [ ] Monitoramento ativo

---

## 🚀 Próximos Passos

1. **Adicionar Autenticação**: Login/Logout
2. **Melhorar Performance**: Adicionar cache
3. **CI/CD**: GitHub Actions para deploy automático
4. **Testes**: Jest + Cypress
5. **Gráficos**: Chart.js para relatórios
6. **Dark Mode**: Toggle de tema
7. **Notificações**: Email para pais/alunos
8. **Mobile App**: React Native

---

## 📞 Suporte

Se algo não funcionar:

1. Verificar logs: `pm2 logs`
2. Checar conexão de banco: `ls -la data.db`
3. Testar API: `curl http://localhost:5000/api/health`
4. Verificar portas: `lsof -i :5000`
5. Rebuild: `npm run build` em ambas as pastas

---

**Dashboard Escolar está pronto para produção! 🎉**
