"""Distância e preço. As ruas formam uma grade, então soma-se o trecho horizontal e o vertical."""

TAXA_BASE = 600          # R$ 6,00
POR_KM = 180             # R$ 1,80
MINIMO = 800             # R$ 8,00
PARTE_DO_MOTOBOY = 85    # % do valor da entrega
DISTANCIA_MINIMA = 1000  # metros (entrega no mesmo bairro)


def distancia_m(origem, destino):
    metros = abs(origem["x_m"] - destino["x_m"]) + abs(origem["y_m"] - destino["y_m"])
    return max(metros, DISTANCIA_MINIMA)


def calcular(origem, destino):
    metros = distancia_m(origem, destino)
    valor = max(MINIMO, TAXA_BASE + POR_KM * metros // 1000)
    return {
        "distancia_m": metros,
        "taxa_base_centavos": TAXA_BASE,
        "valor_centavos": valor,
        "repasse_centavos": valor * PARTE_DO_MOTOBOY // 100,
    }
