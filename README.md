# BAYƐLƐMABAGA: Parallel Bambara–French Dataset

## Overview

**Bayɛlɛmabaga** is a curated, aligned Bambara–French parallel corpus for machine translation and multilingual NLP, originating from the [Corpus Bambara de Référence](http://cormande.huma-num.fr/corbama/run.cgi/first_form). It spans **264** source documents including periodicals, books, short stories, blog posts, and excerpts from the Bible and the Quran.

> **Recommended release (v1.1.0, Parquet)**: For machine learning and modern Hugging Face `datasets` usage, load the cleaned, deduplicated, leak-free release (**45,750** sentence pairs) directly from Hugging Face: [**`RobotsMaliAI/bayelemabaga`**](https://huggingface.co/datasets/RobotsMaliAI/bayelemabaga).
> This GitHub repository hosts the original v1.0.1 archive (**46,976** raw lines) in [`./bayelemabaga/`](./bayelemabaga/).

## Accompanying Publication

- **[Bayelemabaga: Creating Resources for Bambara NLP](https://aclanthology.org/2025.naacl-long.602/)**
  Allahsera Auguste Tapo, Kevin Assogba, Christopher M. Homan, M. Mustafa Rafique, and Marcos Zampieri.
  *Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (NAACL 2025, Volume 1: Long Papers)*, pp. 12060–12070, April 2025.
  DOI: [10.18653/v1/2025.naacl-long.602](https://doi.org/10.18653/v1/2025.naacl-long.602)

## Usage

```python
from datasets import load_dataset

# Loads the cleaned v1.1.0 Parquet release from Hugging Face ("bam-fr" default; "fr-bam" also available)
ds = load_dataset("RobotsMaliAI/bayelemabaga")
print(ds["train"][0])
# {"translation": {"bam": "...", "fr": "..."}}
```

## Dataset Statistics

### Hugging Face Release (v1.1.0 — Cleaned, Deduplicated)

| Split | Lines | Share | Avg. Bam Length (chars) | Avg. Fr Length (chars) |
|:------|------:|------:|------------------------:|-----------------------:|
| `train` | 36,532 | 79.85% | 64.36 | 80.45 |
| `validation` | 4,549 | 9.94% | 74.78 | 88.90 |
| `test` | 4,669 | 10.21% | 39.40 | 57.43 |
| **Total** | **45,750** | **100%** | **62.85** | **78.94** |

### GitHub Archive (v1.0.1 — Raw)

| Split | Lines | Share |
|:------|------:|------:|
| `train` | 37,580 | 80% |
| `valid` | 4,698 | 10% |
| `test` | 4,698 | 10% |
| **Total** | **46,976** | **100%** |

- French tokens (spaCy): `691,312` (`32,018` types) · Bambara tokens (Daba): `660,732` (`29,382` types) · Text sources: `264`

## Sources & Notes

- **Sources**: Full list of the 264 source documents is available in [`bayelemabaga/sources.txt`](./bayelemabaga/sources.txt).
- **Orthography note**: The character `ʃ` (*sh/shy* sound) is preserved in the corpus, though it is not part of standard Bambara or French orthography.

## License

This dataset is licensed under **Creative Commons Attribution-ShareAlike 4.0 International ([`CC-BY-SA-4.0`](./LICENSE))**.

## Citation

```bibtex
@misc{bayelemabagamldataset2022,
    title={Machine Learning Dataset Development for Manding Languages},
    author={
        Valentin Vydrin and
        Jean-Jacques Meric and
        Kirill Maslinsky and
        Andrij Rovenchak and
        Allahsera Auguste Tapo and
        Sebastien Diarra and
        Christopher Homan and
        Marco Zampieri and
        Michael Leventhal
    },
    howpublished = {\url{https://github.com/robotsmali-ai/datasets}},
    year={2022}
}
```

## Contact

- `sdiarra <at> robotsmali <dot> org`
- `aat3261 <at> rit <dot> edu`
