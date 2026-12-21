---
layout: ./../../layouts/BlogPostLayout.astro
title: "ABC489 C振り返り"
date: "2026/12/21"
---

[問題文](https://atcoder.jp/contests/abc489/tasks/abc489_c)の解説です。

<img src="https://yuji0276.dev/blog/abc489_c/%E3%82%B9%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%B3%E3%82%B7%E3%83%A7%E3%83%83%E3%83%88%202026-12-21%2010.44.07.png" width="50%">

## 提出したコード
```go
package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	reader := bufio.NewReader(os.Stdin)
	writer := bufio.NewWriter(os.Stdout)
	defer writer.Flush()
	var n, q int
	fmt.Fscan(reader, &n, &q)

	reserveStart := make([]int, n)
	reserveEnd := make([]int, n)
	for i := range n {
		var l, r int
		fmt.Fscan(reader, &l, &r)
		reserveStart[i] = l
		reserveEnd[i] = r
	}

	queriesStart := make([]int, q)
	queriesEnd := make([]int, q)
	for i := range q {
		var s, e int
		fmt.Fscan(reader, &s, &e)
		queriesStart[i] = s
		queriesEnd[i] = e
	}

	for i := range q {
		count := 0
		for j := range n {
			if (queriesStart[i] >= reserveEnd[j]) || (queriesEnd[i] <= reserveStart[j]) {
				count++
			}
		}
		fmt.Fprintln(writer, count)
	}
}
```

予約の開始、終了時刻。問い合わせの開始、終了時刻の４つの配列を用意します。  
具体的な変数名は`reserveStart`,`reserveEnd`,`queriesStart`,`queriesEnd`としています。  
ある問い合わせの開始時刻が予約の終了時刻より前に来ている、または、問い合わせの終了時刻が部屋の予約開始時刻よりも後に来ているときにcount変数を増やすという回答を作成しました。  
制限についてN,Qが2×10⁵5だったので二重ループを用いたこの回答はTLEしました。

## コンテスト中に思いついた回答
これを解決するために2つの解決策を案として考えました。
- 重みつけ配列を使って全部屋を一つの数直線として表す
- ハッシュ化してO(N)に計算量を落とす

しかし、これらは間違いでした。
### 重みつけ配列(いもす法のような解き方)
各時刻tで何件予約があるかを表した配列を用意すれば解答できるのではないかと考えました。  
例えば、[1,3],[2,6][5,8]という3件の予約が入っていた場合、配列は
`[1,2,2,1,2,2,1,1]`となります。各問い合わせの最大値を取って部屋数から引いたらいいのではないかと思いました。  
最初、区間の長さが問題になると考えていました。例えば以下のような例で

```
3 4
0 1
1 1000000000
0 1
0 1
1 1000000000
0 1000000000
1 1000000000
```
配列の長さがとても大きくなるときに解答できないのではないかと考えていました。
Cluadeに聞くとどうやらそこは問題でないようです。

>これは座標圧縮と組み合わせて求められます。  
10^9まで大きくなる問題は解決できます。  
問題はいもす法は区間のクエリに答えることができない点です。[S,E)のなかで前半にA,後半にBが使われていると、どの時点でも使用数は1なのに空いていない部屋は2つあります。  
各時点の値のmaxや和をとっても区間の中で一度も使われた部屋の数になりません

私が重みつけ配列で求めることのできるのはその時刻で同時に使われていた部屋の最大数で、  
問題が聞いているのは区間の中でどこかで一度でも使われた部屋の数だったという訳です。  

### ハッシュ化
ハッシュを使えばO(N)で解けるというのを聞いたことがあったので検討してみました。
ハッシュが得意なのは=の条件を満たすもので今回は不等号の条件なので合致しません。

## 模範解答
TLEしたコードの大筋はあっていました。  
`reserveStart`、`reserveEnd`をそれぞれソートして条件を満たすもののインデックスを二分探索で取れば正解でした。  
それぞれをソートして良い理由は条件がR<=Sの個数とL>=Eの個数を独立してカウントいているためです。

```go
package main

import (
	"bufio"
	"fmt"
	"os"
	"sort"
)

func main() {
	reader := bufio.NewReader(os.Stdin)
	writer := bufio.NewWriter(os.Stdout)
	defer writer.Flush()
	var n, q int
	fmt.Fscan(reader, &n, &q)

	reserveStart := make([]int, n)
	reserveEnd := make([]int, n)
	for i := range n {
		var l, r int
		fmt.Fscan(reader, &l, &r)
		reserveStart[i] = l
		reserveEnd[i] = r
	}

	queriesStart := make([]int, q)
	queriesEnd := make([]int, q)
	for i := range q {
		var s, e int
		fmt.Fscan(reader, &s, &e)
		queriesStart[i] = s
		queriesEnd[i] = e
	}

	sort.Ints(reserveStart)
	sort.Ints(reserveEnd)

	for i := range q {
		count := 0
		count += sort.SearchInts(reserveEnd, queriesStart[i]+1)
		count += n - sort.SearchInts(reserveStart, queriesEnd[i])
		fmt.Fprintln(writer, count)
	}
}
```
Goには`SearchInts(a []int, x int)`という関数が標準ライブラリであり、aという配列の中でx以上の値が最初に出てくる位置を返します。   
探索方法は二分探索で計算量はO(log n)です。  
