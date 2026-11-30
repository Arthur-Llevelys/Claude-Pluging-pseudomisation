# Modèle de reconnaissance des noms

- Modèle : CamemBERT-NER (Jean-Baptiste Polle), entraîné sur WikiNER français — licence MIT
  <https://huggingface.co/Jean-Baptiste/camembert-ner>
- Version ONNX quantifiée 8 bits : <https://huggingface.co/Xenova/camembert-ner> (`onnx/model_quantized.onnx`)
- Empreinte SHA-256 du fichier complet : `43507a27e7e5500b5e197c8c7de803bc94bcc29ce156fcbb19bda18ed322960d` (vérifiée par l'extension après recollage des deux parties)
- Exécuté localement par transformers.js 3.8.1 (Apache 2.0) et onnxruntime-web 1.22.0-dev.20250409-89f8206ba4 (MIT) : dossier `lib/`.

Le fichier du modèle est coupé en deux parties de moins de 100 Mo (limite de GitHub) ; l'extension les recolle en mémoire.
