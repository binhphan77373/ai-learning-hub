"""P30. Compare lexical rankings on a small Vietnamese retrieval fixture."""

from collections import Counter
from math import log1p, log2
import re
from statistics import mean
from unicodedata import normalize, category


DOCUMENTS = {
    "D01": "Thẻ thư viện đã hết hạn có thể gia hạn trực tuyến.",
    "D02": "Phòng đọc tầng hai mở cửa từ tám giờ.",
    "D03": "In tài liệu đen trắng giá 500 đồng mỗi trang.",
    "D04": "Thông báo TB-42. Thư viện đóng cửa vào ngày nghỉ lễ.",
    "D05": "Thông báo TB-24. Lịch vệ sinh phòng đọc vào cuối tuần.",
    "D06": "Sách mượn có thể gia hạn thêm 14 ngày.",
    "D07": "Tủ gửi đồ nằm ở tầng trệt cạnh lối vào.",
    "D08": "Lịch sinh hoạt câu lạc bộ bóng đá vào cuối tuần.",
    "D09": "Hồ sơ học bổng dành cho sinh viên hoàn cảnh khó khăn được nộp qua phòng công tác sinh viên.",
}
QUERIES = [
    ("Q01", "tủ gửi đồ tầng trệt", {"D07"}),
    ("Q02", "tu gui do tang tret", {"D07"}),
    ("Q03", "TB-42", {"D04"}),
    ("Q04", "quy định gia hạn", {"D01", "D06"}),
    ("Q05", "giá in đen trắng", {"D03"}),
    ("Q06", "bổng", {"D09"}),
    ("Q07", "giá vé gửi xe", set()),
]
POOL_DEPTH = 4
CUTOFF = 2
RRF_CONSTANT = 60


def words(text, *, fold_accents=False):
    text = normalize("NFC", text.casefold())
    if fold_accents:
        text = "".join(
            char for char in normalize("NFD", text.replace("đ", "d"))
            if category(char) != "Mn"
        )
    return re.findall(r"[^\W_]+", text)


def trigrams(text):
    grams = set()
    for word in words(text, fold_accents=True):
        bordered = f"^{word}$"
        grams.update(bordered[start:start + 3] for start in range(len(bordered) - 2))
    return grams


def rank_positive(scores):
    return [
        doc_id for doc_id in sorted(scores, key=lambda doc_id: (-scores[doc_id], doc_id))
        if scores[doc_id] > 0
    ]


def rank_bm25(query_terms, term_counts):
    # Weight each distinct query term once for this comparison.
    k1, b = 1.2, 0.75
    sizes = {doc_id: sum(counts.values()) for doc_id, counts in term_counts.items()}
    average_size = mean(sizes.values())
    scores = dict.fromkeys(term_counts, 0.0)
    for term in dict.fromkeys(query_terms):
        document_frequency = sum(term in counts for counts in term_counts.values())
        idf = log1p((len(term_counts) - document_frequency + 0.5) / (document_frequency + 0.5))
        for doc_id, counts in term_counts.items():
            count = counts[term]
            length_adjustment = k1 * (1 - b + b * sizes[doc_id] / average_size)
            scores[doc_id] += idf * count * (k1 + 1) / (count + length_adjustment)
    return rank_positive(scores)


def rank_trigrams(query_grams, document_grams):
    scores = {}
    for doc_id, grams in document_grams.items():
        union = query_grams | grams
        scores[doc_id] = len(query_grams & grams) / len(union) if union else 0
    return rank_positive(scores)


def fuse_rankings(*rankings):
    scores = Counter()
    for ranking in rankings:
        for rank, doc_id in enumerate(ranking[:POOL_DEPTH], start=1):
            scores[doc_id] += 1 / (RRF_CONSTANT + rank)
    return rank_positive(scores)


def score_ranking(ranking, relevant):
    if not relevant:
        return None  # This benchmark reports unscored queries separately.
    top = ranking[:CUTOFF]
    recall = len(set(top) & relevant) / len(relevant)
    dcg = sum(
        1 / log2(rank + 1) for rank, doc_id in enumerate(top, start=1) if doc_id in relevant
    )
    ideal_dcg = sum(1 / log2(rank + 1) for rank in range(1, min(CUTOFF, len(relevant)) + 1))
    return recall, dcg / ideal_dcg


def main():
    word_index = {doc_id: Counter(words(text)) for doc_id, text in DOCUMENTS.items()}
    folded_index = {
        doc_id: Counter(words(text, fold_accents=True)) for doc_id, text in DOCUMENTS.items()
    }
    gram_index = {doc_id: trigrams(text) for doc_id, text in DOCUMENTS.items()}
    results = {}
    print(f"Pool depth {POOL_DEPTH} | Score cutoff {CUTOFF} | RRF constant {RRF_CONSTANT}")

    for query_id, query, relevant in QUERIES:
        word_ranking = rank_bm25(words(query), word_index)
        gram_ranking = rank_trigrams(trigrams(query), gram_index)
        rankings = {
            "BM25": word_ranking,
            "Folded BM25": rank_bm25(words(query, fold_accents=True), folded_index),
            "Trigrams": gram_ranking,
            "RRF": fuse_rankings(word_ranking, gram_ranking),
        }
        relevant_ids = ", ".join(sorted(relevant)) or "(none)"
        print(f"\n{query_id} {query} | relevant: {relevant_ids}")
        for method, ranking in rankings.items():
            top = ", ".join(ranking[:CUTOFF]) or "(none)"
            scores = score_ranking(ranking, relevant)
            metrics = "Recall=n/a nDCG=n/a"
            if scores is not None:
                recall, ndcg = scores
                results.setdefault(method, []).append(scores)
                metrics = f"Recall={recall:.3f} nDCG={ndcg:.3f}"
            print(f"  {method:12} {top:10} {metrics}")

    excluded = sum(not relevant for _, _, relevant in QUERIES)
    print(f"\nMean over {len(QUERIES) - excluded} scored queries ({excluded} with no relevant document)")
    for method, scores in results.items():
        recalls, ndcgs = zip(*scores)
        print(f"  {method:12} Recall@{CUTOFF}={mean(recalls):.3f} nDCG@{CUTOFF}={mean(ndcgs):.3f}")


if __name__ == "__main__":
    main()
