"""Chama no Corre: rode `python app.py` e o navegador abre sozinho."""
import argparse
import webbrowser

from chamanocorre.servidor import criar_servidor


def main():
    opcoes = argparse.ArgumentParser(description="Chama no Corre: entregas com motoboys parceiros")
    opcoes.add_argument("--porta", type=int, default=8000)
    opcoes.add_argument("--sem-navegador", action="store_true")
    args = opcoes.parse_args()
    try:
        servidor = criar_servidor(args.porta)
    except OSError:
        raise SystemExit(f"A porta {args.porta} está ocupada. Tente: python app.py --porta 8001")
    endereco = f"http://127.0.0.1:{args.porta}"
    print(f"Chama no Corre rodando em {endereco}  (Ctrl+C para parar)")
    if not args.sem_navegador:
        webbrowser.open(endereco)
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        print("\nAté a próxima.")
    finally:
        servidor.server_close()


if __name__ == "__main__":
    main()
