---
layout: default
title: できること
eyebrow: Features
lead: 撮って、比べて、買い時がわかる。トクミルでできることを画面で紹介します。
description: トクミルのバーコード・値札スキャン、価格比較、買い時ノート、節約レポート、家族共有、最安値MAPなどの機能
permalink: /features.html
body_class: features-page
preload_image: /assets/images/store/screenshots/price-comparison.webp
---

<section class="feature-hero" aria-labelledby="features-title">
  <div class="hero__inner content-shell">
    <div class="hero__copy">
      <p class="eyebrow">Features</p>
      <h1 id="features-title">できること</h1>
      <p class="hero__tagline">撮って、比べて、<br>買い時がわかる。</p>
      <nav class="feature-index" aria-label="機能一覧">
        <a href="#scan">{% include symbol.html icon="scan" %}<span>01</span>撮る</a>
        <a href="#compare">{% include symbol.html icon="compare" %}<span>02</span>比べる</a>
        <a href="#pricebook">{% include symbol.html icon="record" %}<span>03</span>買い時を知る</a>
        <a href="#watch">{% include symbol.html icon="watch" %}<span>04</span>値下がりを待つ</a>
        <a href="#review">{% include symbol.html icon="chart" %}<span>05</span>振り返る</a>
        <a href="#share">{% include symbol.html icon="family" %}<span>06</span>共有する</a>
        <a href="#map">{% include symbol.html icon="map" %}<span>07</span>探す</a>
        <a href="#premium">無料版とPremium</a>
        <a href="#limits">対応していないもの</a>
      </nav>
    </div>
    <div class="feature-fan">
      <figure class="phone"><img src="{{ "/assets/images/store/screenshots/buying-time-note.webp" | relative_url }}" width="1080" height="2400" fetchpriority="high" decoding="async" alt=""></figure>
      <figure class="phone"><img src="{{ "/assets/images/store/screenshots/price-comparison.webp" | relative_url }}" width="1080" height="2400" fetchpriority="high" decoding="async" alt="トクミルの価格比較画面"></figure>
      <figure class="phone"><img src="{{ "/assets/images/store/screenshots/lowest-price-map.webp" | relative_url }}" width="1080" height="2400" decoding="async" alt=""></figure>
    </div>
  </div>
  <div class="scroll-cue" aria-hidden="true"><span>SCROLL TO DISCOVER</span><i></i></div>
</section>

<div class="features-page-content">
<section class="features-manifesto feature-intro content-shell">
  <div><p class="eyebrow">The everyday price companion</p><h2>撮って比べるだけで、<br><em>いちばん安い</em>が見つかる</h2></div>
  <p>買い物中の「これ、どっちがお得？」に、撮影から記録までひとつの流れで答えます。</p>
</section>

<div class="feature-bar">
<nav class="feature-journey-nav" id="features-list" aria-label="機能一覧">
  <a href="#scan">01 撮る</a>
  <a href="#compare">02 比べる</a>
  <a href="#pricebook">03 買い時を知る</a>
  <a href="#watch">04 値下がりを待つ</a>
  <a href="#review">05 振り返る</a>
  <a href="#share">06 共有する</a>
  <a href="#map">07 探す</a>
  <a href="#premium">無料版とPremium</a>
  <a href="#limits">対応していないもの</a>
</nav>
</div>

<section class="feature-showcase content-shell">
  <article id="scan" class="feature-card">
    <div class="feature-card__copy"><p class="feature-card__number">01 / SCAN</p><h2>商品と値札を撮る</h2><h3><span>バーコードが読めなくても、</span>パッケージから探せる</h3><p>商品のJANコードをカメラでスキャンし、値札の価格も比較に加えられます。バーコードをスキャンできない商品は、パッケージを撮影して候補を探せます。商品名で検索することもできます。</p></div>
    <div class="feature-card__visual" data-preview><span class="feature-card__visual-label">01 / SCAN</span><div class="screen-window"><img src="{{ "/assets/images/store/screenshots/home.webp" | relative_url }}" width="1080" height="2400" loading="lazy" alt="トクミルのホーム画面"></div></div>
    <p class="feature-card__hint">明るい場所で商品正面を枠内に収めると認識しやすくなります。スキャンした内容は、確定する前に確認してください。</p>
  </article>

  <article id="compare" class="feature-card">
    <div class="feature-card__copy"><p class="feature-card__number">02 / COMPARE</p><h2>本当の最安値を比べる</h2><h3>ネットと店頭の価格を、単価まで比べる</h3><p>楽天市場・Yahoo!ショッピングの検索結果と店頭価格を、1個あたりの価格で比較。送料無料・新品・単品などの条件で絞り込めます。Amazonは検索結果ページを開いて確認できます。</p></div>
    <div class="feature-card__visual" data-preview><span class="feature-card__visual-label">02 / COMPARE</span><div class="screen-window"><img src="{{ "/assets/images/store/screenshots/price-comparison.webp" | relative_url }}" width="1080" height="2400" loading="lazy" alt="トクミルの価格比較画面"></div></div>
    <p class="feature-card__hint">価格・在庫・送料は取得時点の参考情報です。購入前に販売元の最新情報を確認してください。</p>
  </article>

  <article id="pricebook" class="feature-card">
    <div class="feature-card__copy"><p class="feature-card__number">03 / PRICE BOOK</p><h2>買い時を見つける</h2><h3><span>あなたの最安値と、</span><span>ネットの相場をあわせて見る</span></h3><p>購入記録から、自分がこれまでで一番安く買えた最安値を確認できます。購入した商品のネット相場を自動でチェックし、相場の傾向と買い時の目安を表示します。</p></div>
    <div class="feature-card__visual" data-preview><span class="feature-card__visual-label">03 / PRICE BOOK</span><div class="screen-window"><img src="{{ "/assets/images/store/screenshots/buying-time-note.webp" | relative_url }}" width="1080" height="2400" loading="lazy" alt="トクミルの買い時ノート画面"></div></div>
    <p class="feature-card__hint">相場の自動チェックは無料版で2件、Premiumで20件まで。単価推移のグラフと地域の店頭相場はPremiumで表示されます。</p>
  </article>

  <article id="watch" class="feature-card">
    <div class="feature-card__copy"><p class="feature-card__number">04 / WATCH</p><h2>値下がりを待つ</h2><h3><span>マイリストに入れて、</span>目標価格を決めておく</h3><p>気になる商品をマイリストに保存し、目標価格を設定できます。目標価格まで下がると、アプリ内の表示や通知でお知らせします。</p></div>
    <div class="feature-card__visual" data-preview><span class="feature-card__visual-label">04 / WATCH</span><div class="screen-window"><img src="{{ "/assets/images/store/screenshots/my-list.webp" | relative_url }}" width="1080" height="2400" loading="lazy" alt="トクミルのマイリスト画面"></div></div>
    <p class="feature-card__hint">マイリストは無料版で10件、Premiumで20件まで登録できます。通知は端末設定や価格の更新状況により届かない場合があります。</p>
  </article>

  <article id="review" class="feature-card">
    <div class="feature-card__copy"><p class="feature-card__number">05 / REVIEW</p><h2>節約を振り返る</h2><h3><span>小さな差額を、</span>月ごと・年ごとにまとめて見る</h3><p>購入時に記録した差額を、月ごと・年ごとに確認できます。カテゴリや購入元（店頭・楽天など）ごとの内訳も見られます。</p></div>
    <div class="feature-card__visual" data-preview><span class="feature-card__visual-label">05 / REVIEW</span><div class="screen-window"><img src="{{ "/assets/images/store/screenshots/savings-report.webp" | relative_url }}" width="1080" height="2400" loading="lazy" alt="トクミルの節約レポート画面"></div></div>
    <p class="feature-card__hint">記録したデータの扱いは、<a href="{{ "/privacy.html" | relative_url }}">プライバシーポリシー</a>で確認できます。</p>
  </article>

  <article id="share" class="feature-card">
    <div class="feature-card__copy"><p class="feature-card__number">06 / SHARE</p><h2>家族で共有する</h2><h3><span>買い物リストも節約記録も、</span>家族みんなで</h3><p>招待コードで家族グループに参加すると、買い物リストや節約記録を家族で共有できます。だれがいくら節約したかも、メンバーごとに確認できます。</p></div>
    <div class="feature-card__visual" data-preview><span class="feature-card__visual-label">06 / SHARE</span><div class="screen-window"><img src="{{ "/assets/images/store/screenshots/family-sharing.webp" | relative_url }}" width="1080" height="2400" loading="lazy" alt="パパとママとわたしの節約を確認できる家族レポート画面"></div></div>
    <p class="feature-card__hint">家族は無料版で3人、Premiumで7人まで。共有する情報と保存期間は<a href="{{ "/privacy.html" | relative_url }}">プライバシーポリシー</a>で確認できます。</p>
  </article>

  <article id="map" class="feature-card">
    <div class="feature-card__copy"><p class="feature-card__number">07 / MAP BETA</p><h2>近くの最安値を探す</h2><h3><span>地図で見比べて、</span>行くお店を決める</h3><p>値札をスキャンしたときに記録された周辺のお店の価格を、地図と一覧で確認。近くの価格を見比べて、行くお店を選べます。</p></div>
    <div class="feature-card__visual" data-preview><span class="feature-card__visual-label">07 / MAP BETA</span><div class="screen-window"><img src="{{ "/assets/images/store/screenshots/lowest-price-map.webp" | relative_url }}" width="1080" height="2400" loading="lazy" alt="トクミルの最安値MAP画面"></div></div>
    <p class="feature-card__hint">ベータ版の機能です。位置情報の利用は任意で、地域によってはデータが少なく表示されない場合があります。</p>
  </article>
</section>

<div class="feature-ending-wrap content-shell"><div class="feature-ending"><div><p class="eyebrow">Themes</p><h2>好きなテーマで、<br>毎日の記録を続ける。</h2><p>Premiumプランでは、アプリの配色を好みのテーマに切り替えられます。</p></div><img src="{{ "/assets/images/store/screenshots/premium-themes.webp" | relative_url }}" width="540" height="1200" loading="lazy" alt="トクミルのPremiumテーマ画面"></div></div>

<section id="premium" class="feature-boundaries content-shell">
  <div class="feature-boundaries__heading"><h2>無料版とPremium</h2></div>
  <div class="feature-boundaries__body">
    <table class="plan-table"><thead><tr><th scope="col">機能</th><th scope="col">無料版</th><th scope="col">Premium</th></tr></thead><tbody><tr><th scope="row">パッケージ撮影</th><td>10回/日</td><td>20回/日</td></tr><tr><th scope="row">バーコード＋値札</th><td>20回/日</td><td>40回/日</td></tr><tr><th scope="row">価格検索</th><td>50回/日</td><td>150回/日</td></tr><tr><th scope="row">最安値MAP検索</th><td>15回/日</td><td>100回/日</td></tr><tr><th scope="row">マイリスト</th><td>10件</td><td>20件</td></tr><tr><th scope="row">相場の自動チェック</th><td>2件</td><td>20件</td></tr><tr><th scope="row">家族メンバー</th><td>3人</td><td>7人</td></tr><tr><th scope="row">単価推移グラフ・地域の店頭相場</th><td>─</td><td>○</td></tr><tr><th scope="row">テーマの変更</th><td>─</td><td>○</td></tr></tbody></table>
    <p>Premiumは月額290円（税込）の自動更新プランです。解約・返金などの条件は<a href="{{ "/tokushoho.html" | relative_url }}">特定商取引法に基づく表記</a>を確認してください。</p>
  </div>
</section>

<section id="limits" class="feature-boundaries content-shell">
  <div class="feature-boundaries__heading"><h2>対応していないもの</h2></div>
  <div class="feature-boundaries__body">
    <ul><li>生鮮食品、店内調理品など、EC比較に適さない商品</li><li>価格や在庫のリアルタイムな表示</li><li>すべての店舗・ECサイトの商品網羅</li><li>画像認識の結果の完全な正確性</li></ul>
    <p>トクミルは購入判断を補助するアプリです。最終的な価格・内容量・送料・在庫は販売元でご確認ください。</p>
  </div>
</section>
</div>
