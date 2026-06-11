# Meus Remédios 💊

Aplicativo mobile desenvolvido em **React Native (Expo)** com back-end em **Python (FastAPI)**. O projeto permite o gerenciamento completo (CRUD) de uma lista de medicamentos, incluindo definição de dosagens, datas de início e intervalos entre as doses.

---

## 🛠️ Tecnologias Utilizadas

| Camada | Tecnologias |
|---|---|
| **Front-end** | React Native, Expo, Axios |
| **Back-end** | Python, FastAPI, Uvicorn |

---

## 🚀 Como rodar o projeto localmente

Para que o aplicativo funcione, é necessário rodar o back-end e o front-end **simultaneamente em terminais separados**.

---

### Passo 1 — Back-end (API)

O servidor precisa estar ativo para que o app consiga buscar, salvar, editar e excluir medicamentos.

**1. Navegue até a pasta da API:**
```bash
cd remedios-api
```

**2. Ative o ambiente virtual do Python:**
```bash
source venv/bin/activate
```

**3. Instale as dependências** *(somente na primeira vez):*
```bash
pip install -r requirements.txt
```

**4. Inicie o servidor:**
```bash
python run.py
```

> ✅ O servidor estará escutando em `http://0.0.0.0:8000`.
> Acesse a documentação interativa (Swagger) em: **http://127.0.0.1:8000/docs**

---

### Passo 2 — Front-end (Aplicativo)

Com o servidor rodando, abra uma **nova aba ou janela** no terminal.

**1. Navegue até a pasta do aplicativo:**
```bash
cd remedios-app
```

**2. Instale as dependências do Node** *(somente na primeira vez):*
```bash
npm install
```

**3. Inicie o empacotador do Expo:**
```bash
npx expo start
```

**4.** Pressione **`i`** no terminal para abrir o aplicativo no Simulador do iOS.

---

## 🔌 Configuração de Conexão

> ⚠️ **Importante:** o arquivo responsável por conectar o app ao back-end é o `services/api.ts`. A `baseURL` deve ser ajustada conforme o ambiente utilizado.

| Ambiente | URL |
|---|---|
| **iOS Simulator** *(padrão)* | `http://127.0.0.1:8000` |
| **Emulador Android** | `http://10.0.2.2:8000` |
| **Aparelho físico (Wi-Fi)** | `http://<SEU_IP_LOCAL>:8000` *(ex: `http://192.168.0.251:8000`)* |

Após alterar o arquivo, pressione **`r`** no terminal do Expo para recarregar o aplicativo.

---

## 📁 Estrutura Principal do Front-end

```
remedios-app/
├── app/
│   └── index.tsx          # Tela principal, lista de medicamentos e controle do Modal
├── components/
│   └── RemedioCard.tsx    # Componente visual individual de cada medicamento
├── services/
│   └── api.ts             # Configuração do Axios para comunicação com o back-end
└── types/
    └── remedio.ts         # Tipagem TypeScript (snake_case: data_inicio, intervalo_horas)
```
