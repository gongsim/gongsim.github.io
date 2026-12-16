---
title: 이분 탐색 경계 실수 줄이기 (예시 글)
category: 알고리즘
summary: lower_bound / upper_bound를 반열린 구간으로 통일해서 생각하기.
---

> 블로그 글 형식을 보여 주는 **예시 글**이에요.

구간을 항상 `[lo, hi)` 반열린 구간으로 잡으면 경계 처리가 단순해집니다.

```cpp
// x 이상이 처음 나오는 위치
int lower_bound(const vector<int>& a, int x) {
    int lo = 0, hi = a.size();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
```

- 루프 조건은 `lo < hi`
- 답이 될 수 없는 쪽만 `mid + 1`로 버린다
