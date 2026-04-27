@echo off
echo Configurando o seu perfil do Git e enviando os arquivos...
echo.

(
git init
git config user.name "gs1178546-art"
git config user.email "gs1178546-art@users.noreply.github.com"
git add .
git commit -m "Upload inicial"
git branch -M main
git remote add origin https://github.com/gs1178546-art/teste01.git
git remote set-url origin https://github.com/gs1178546-art/teste01.git
git push -f -u origin main
) > git_log.txt 2>&1

echo Processo concluído! Pode fechar esta janela.
pause
