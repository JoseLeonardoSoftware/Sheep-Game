# Sheep Game

**Sheep Game** é um jogo cristão mobile-first. O primeiro minigame é **Quem Acaba?**.

## Recursos implementados
- Nome corrigido para Sheep Game em interface, título, manifesto e configuração nativa.
- Ícone próprio de uma ovelhinha fofa (PNG 192/512, ícone Apple 180 e favicon).
- Interface responsiva para celulares.
- Botão **INSTALAR**:
  - Android/Chromium: abre o prompt nativo quando o navegador disponibiliza `beforeinstallprompt`.
  - iPhone/iPad: mostra instruções corretas para Safari > Compartilhar > Adicionar à Tela de Início.
  - Quando já está instalado, identifica o modo standalone e informa o estado.
- Cache offline local com Service Worker e precache dos arquivos do jogo.
- Fontes sem dependência de Google Fonts; não há bibliotecas remotas necessárias para jogar.
- Sorteio local: 3–20 participantes, quantidade de cabras configurável, tema bíblico/gospel e revelação individual.
- Efeitos sonoros locais gerados pelo navegador.
- Configuração Capacitor para gerar versões nativas Android e iOS.

## Importante sobre instalação e funcionamento offline
O botão instala a versão PWA nos navegadores/plataformas que oferecem esse recurso. No iOS, a Apple exige que a pessoa confirme a adição à tela inicial pelo Safari; nenhum site pode fazer isso silenciosamente por um botão.

Para instalar a PWA, o projeto precisa estar publicado em **HTTPS** e ser aberto uma primeira vez com conexão para baixar e armazenar os arquivos. Depois que o cache estiver completo, as telas e o jogo funcionam offline. Atualizações futuras precisam de conexão para serem baixadas.

Se a exigência for um aplicativo nativo distribuído como APK/IPA:
- Android: gere o APK com Android Studio (ou build tooling Android).
- iOS: precisa de macOS, Xcode e assinatura Apple; distribuição normalmente via TestFlight/App Store.
O ZIP contém o código e a configuração Capacitor, mas não contém APK/IPA já assinado.

## Testar no computador
Na pasta do projeto:
```bash
npm install
npm run start
```
Abra o endereço local exibido. Para testar PWA/offline em celular, publique `www/` em um host HTTPS ou use um túnel HTTPS. `file://` não permite Service Worker.

## Gerar aplicativo nativo Android
Pré-requisitos: Node.js, Android Studio e Android SDK.
```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
```
No Android Studio: **Build > Build Bundle(s) / APK(s) > Build APK(s)**. Instale o APK gerado no aparelho Android. O aplicativo nativo empacota os arquivos locais em `www`, então o jogo não precisa de internet.

## Gerar aplicativo nativo iOS
Pré-requisitos: macOS, Xcode e configuração de assinatura Apple.
```bash
npm install
npx cap add ios
npx cap sync ios
npx cap open ios
```
Compile e assine pelo Xcode. Para instalar em outros iPhones, use TestFlight ou distribuição apropriada. O app nativo empacota os arquivos localmente e o jogo não precisa de internet.

## Privacidade
O sorteio e os temas ficam na memória do aparelho. Não há servidor, login ou envio de papéis. Cada participante deve tocar em **OK** antes de entregar o aparelho à próxima pessoa.
