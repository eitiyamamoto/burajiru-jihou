const slides = `
<!-- スライド1: タイトル（簡潔版） -->
<section>
  <div class="slide-header">
    <div class="slide-logos">
      <img src="/assets/sokendai.png" alt="SOKENDAI" />
      <img src="/assets/nii.png" alt="NII" />
    </div>
  </div>
  <h2 class="text-4xl font-semibold">海外邦字新聞の<br/>テキストデータ化に向けた<br/>マルチモーダルLLM活用の<br/>予備的検討</h2>

  <br/>
  <p class="mt-10">
    <strong>ヤマモト・ビクトル・エイイチ</strong><br/>
    <strong>武田英明</strong><br/>
    総合研究大学院大学 / 国立情報学研究所
  </p>
</section>

<!-- スライド2: 研究の背景（歴史的意義） -->
<!-- スライド7A: 定量評価の結果（ページ1・2） -->
<section>
  <div class="slide-header">
    <div class="slide-logos">
      <img src="/assets/sokendai.png" alt="SOKENDAI" />
      <img src="/assets/nii.png" alt="NII" />
    </div>
  </div>
  <h3>定量評価の結果（ページ1・2）</h3>
  <table class="text-xs w-full" style="width: 100%;">
    <thead>
      <tr>
        <th>モデル</th>
        <th colspan="2">ページ1</th>
        <th colspan="2">ページ2</th>
      </tr>
      <tr>
        <th></th>
        <th>CER↓</th>
        <th>BLEU↑</th>
        <th>CER↓</th>
        <th>BLEU↑</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>NDL OCR Lite</td><td>0.937</td><td>0.868</td><td>1.005</td><td>0.851</td></tr>
      <tr><td>NDL OCR</td><td>0.761</td><td>0.517</td><td>0.793</td><td>0.831</td></tr>
      <tr><td>Gemini 3 Flash</td><td>0.753</td><td>0.716</td><td>0.855</td><td>0.622</td></tr>
      <tr style="background: rgba(100,255,100,0.2);"><td><strong>Gemini 3 Flash (OCR併用)</strong></td><td><strong>0.312</strong></td><td><strong>0.848</strong></td><td>0.564</td><td>0.788</td></tr>
      <tr><td>Gemini 3 Pro</td><td>0.488</td><td>0.847</td><td>0.900</td><td>0.674</td></tr>
      <tr><td>Gemini 3 Pro (OCR併用)</td><td>0.757</td><td>0.870</td><td><strong>0.506</strong></td><td><strong>0.910</strong></td></tr>
      <tr><td>gpt-5-mini (OCR併用)</td><td>0.871</td><td>0.692</td><td>1.142</td><td>0.743</td></tr>
      <tr><td>gpt-5.2 (OCR併用)</td><td>0.655</td><td>0.728</td><td>0.580</td><td>0.902</td></tr>
    </tbody>
  </table>
</section>

<!-- スライド7B: 定量評価の結果（ページ3・4・全体） -->
<section>
  <div class="slide-header">
    <div class="slide-logos">
      <img src="/assets/sokendai.png" alt="SOKENDAI" />
      <img src="/assets/nii.png" alt="NII" />
    </div>
  </div>
  <h3>定量評価の結果（ページ3・4・全体）</h3>
  <table class="text-xs w-full" style="width: 100%;">
    <thead>
      <tr>
        <th>モデル</th>
        <th colspan="2">ページ3</th>
        <th colspan="2">ページ4</th>
        <th colspan="2">全体</th>
      </tr>
      <tr>
        <th></th>
        <th>CER↓</th>
        <th>BLEU↑</th>
        <th>CER↓</th>
        <th>BLEU↑</th>
        <th>CER↓</th>
        <th>BLEU↑</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>NDL OCR Lite</td><td>0.926</td><td>0.793</td><td>1.012</td><td>0.728</td><td>0.964</td><td>0.830</td></tr>
      <tr><td>NDL OCR</td><td>N/A</td><td>N/A</td><td>0.729</td><td>0.753</td><td>N/A</td><td>N/A</td></tr>
      <tr><td>Gemini 3 Flash</td><td>0.760</td><td>0.459</td><td>0.766</td><td>0.685</td><td>0.777</td><td>0.688</td></tr>
      <tr style="background: rgba(100,255,100,0.2);"><td><strong>Gemini 3 Flash (OCR併用)</strong></td><td>0.556</td><td>0.820</td><td><strong>0.524</strong></td><td>0.768</td><td><strong>0.488</strong></td><td><strong>0.853</strong></td></tr>
      <tr><td>Gemini 3 Pro</td><td>0.693</td><td>0.820</td><td>0.881</td><td>0.824</td><td>0.742</td><td>0.845</td></tr>
      <tr><td>Gemini 3 Pro (OCR併用)</td><td><strong>0.479</strong></td><td><strong>0.845</strong></td><td>0.568</td><td>0.703</td><td>0.531</td><td>0.822</td></tr>
      <tr><td>gpt-5-mini (OCR併用)</td><td>0.840</td><td>0.543</td><td>1.012</td><td>0.728</td><td>0.924</td><td>0.837</td></tr>
      <tr><td>gpt-5.2 (OCR併用)</td><td>0.595</td><td>0.850</td><td>0.820</td><td>0.204</td><td>0.656</td><td>0.728</td></tr>
    </tbody>
  </table>
  <p style="margin-top: 12px; font-size: 0.8em;">
    <strong>結論</strong>：Gemini 3 Flash (OCR併用) が全体で最高性能
  </p>
</section>

<!-- スライド8: 各モデルの挙動とheader">
    <div class="slide-header">
      <div class="slide-logos">
        <img src="/assets/sokendai.png" alt="SOKENDAI" />
        <img src="/assets/nii.png" alt="NII" />
      </div>
    </div>
    <img src="/assets/sokendai.png" alt="SOKENDAI" />
    <img src="/assets/nii.png" alt="NII" />
  </div>
  <h3>各モデルの挙動と特性</h3>
  <h4>Gemini 3シリーズ</h4>
  <ul>
    <li class="fragment"><strong>Flash</strong>：OCR併用で大幅な性能向上</li>
    <li class="fragment"><strong>Pro</strong>：OCR非併用でも高精度、併用でさらに向上（ページによってはばらつきあり）</li>
  </ul>
  <h4 style="margin-top: 30px;">GPT-5シリーズ</h4>
  <ul>
    <li class="fragment"><strong>OCR非併用</strong>：テキスト抽出が困難（「解像度が低い」とエラー）</li>
    <li class="fragment"><strong>OCR併用</strong>：抽出可能だが、順序の誤りやハルシネーションが発生</li>
  </ul>
  <h4 style="margin-top: 30px;">ローカルモデル（Gemma 3、DeepSeek-R1）</h4>
  <ul>
    <li class="fragment"><strong>歴史資料に対しては精度が著しく低い</strong></li>
    <li class="fragment">OCR併用でも原文との合致率が極めて低い</li>
  </ul>
</section>header">
    <div class="slide-logos">
      <img src="/assets/sokendai.png" alt="SOKENDAI" />
      <img src="/assets/nii.png" alt="NII" />
    </div
<section>
  <div class="slide-logos">
    <img src="/assets/sokendai.png" alt="SOKENDAI" />
    <img src="/assets/nii.png" alt="NII" />
  </div>
  <h3>コスト分析</h3>
  <table class="text-sm w-full" style="width: 100%;">
    <thead>
      <tr>
        <th>モデル</th>
        <th>時間<br/>(分)</th>
        <th colspan="3">入力</th>
        <th colspan="3">出力</th>
      </tr>
      <tr>
        <th></th>
        <th></th>
        <th>トークン数</th>
        <th>単価<br/>(\$/1M)</th>
        <th>コスト<br/>(ドル/円)</th>
        <th>トークン数</th>
        <th>単価<br/>(\$/1M)</th>
        <th>コスト<br/>(ドル/円)</th>
      </tr>
    </thead>
    <tbody>
      <tr style="background: rgba(100,255,100,0.2);">
        <td><strong>Gemini 3 Flash</strong></td>
        <td>4</td>
        <td>23,524</td>
        <td>\$0.50</td>
        <td>\$0.01 / 2円</td>
        <td>45,248</td>
        <td>\$3.00</td>
        <td>\$0.14 / 22円</td>
      </tr>
      <tr>
        <td>Gemini 3 Pro</td>
        <td>17</td>
        <td>23,600</td>
        <td>\$2.00</td>
        <td>\$0.05 / 8円</td>
        <td>108,137</td>
        <td>\$12.00</td>
        <td>\$1.30 / 203円</td>
      </tr>
      <tr>
        <td>gpt-5-mini</td>
        <td>8</td>
        <td>45,248</td>
        <td>\$0.25</td>
        <td>\$0.01 / 2円</td>
        <td>23,524</td>
        <td>\$2.00</td>
        <td>\$0.05 / 8円</td>
      </tr>
      <tr>
        <td>gpt-5.2</td>
        <td>7</td>
        <td>32,069</td>
        <td>\$1.75</td>
        <td>\$0.01 / 2円</td>
        <td>13,071</td>
        <td>\$14.00</td>
        <td>\$0.33 / 52円</td>
      </tr>
    </tbody>
  </table>
  <div style="margin-top: 30px; font-size: 0.85em;">
    <p><strong>主な知見</strong></p>
    <ul>
      <li><strong>Gemini 3 Flash</strong>：最速（4分）かつ低コスト → コストパフォーマンス最優秀</li>
      <li><strong>Gemini 3 Pro</strong>：推論トークンが多く、出力コストが高い（GPT-5 miniの約26倍）</li>
      <li>GPT-5シリーズ：OCR非併用では出力トークンが少ない（テキスト抽出不可のため）</li>
    </ul>
  </div>
</section>header">
    <div class="slide-logos">
      <img src="/assets/sokendai.png" alt="SOKENDAI" />
      <img src="/assets/nii.png" alt="NII" />
    </div
<section>
  <div class="slide-logos">
    <img src="/assets/sokendai.png" alt="SOKENDAI" />
    <img src="/assets/nii.png" alt="NII" />
  </div>
  <h3>OCR結果の定性的分析</h3>
  <h4>従来型OCR（NDL古典籍OCR-Lite）の特徴</h4>
  <ul>
    <li><strong>文字認識は正確</strong>：個々の文字は高精度で認識</li>
    <li><strong>順序の不整合</strong>：文章の読み順が入れ替わり、意味が通じない箇所が発生</li>
    <li>→ BLEUスコアは高いが、CERは悪化</li>
  </ul>
  <h4 style="margin-top: 30px;">LLMの優位性</h4>
  <ul>
    <li><strong>文脈を考慮した再構成</strong>：段組みレイアウトを理解し、適切な順序で出力</li>
    <li><strong>CERの改善に寄与</strong>：順序の整合性が高い</li>
    <li>特にGemini 3シリheader">
    <div class="slide-logos">
      <img src="/assets/sokendai.png" alt="SOKENDAI" />
      <img src="/assets/nii.png" alt="NII" />
    </div

<!-- スライド11: 発生した課題 -->
<section>
  <div class="slide-logos">
    <img src="/assets/sokendai.png" alt="SOKENDAI" />
    <img src="/assets/nii.png" alt="NII" />
  </div>
  <h3>発生した課題</h3>
  <h4>画像解像度の制約</h4>
  <ul>
    <li>GPT-5.2（OCR非併用）：「画像の解像度が低い」と認識不可</li>
    <li>低解像度画像では認識精度が大きく低下</li>
  </ul>
  <h4 style="margin-top: 30px;">ハルシネーション（誤補完）</h4>
  <ul>
    <li>GPT-5シリーズ：順序の誤りや、一部に存在しない情報を生成</li>
    <li>モデルが文脈から「推測」してしまう問題</li>
  </ul>
  <h4 style="margin-top: 30px;">モデルごとの精度のばらつき</h4>
  <ul>
    <li>複雑なレイアウトではページごとに精度が変動</li>
    <li>ローカルモデル：歴史資料header">
    <div class="slide-logos">
      <img src="/assets/sokendai.png" alt="SOKENDAI" />
      <img src="/assets/nii.png" alt="NII" />
    </div

<!-- スライド12: NDL古典籍OCR-Lite結果 -->
<section>
  <div class="slide-header">
    <div class="slide-logos">
      <img src="/assets/sokendai.png" alt="SOKENDAI" />
      <img src="/assets/nii.png" alt="NII" />
    </div>
  </div>
  <h3>OCR結果例：NDL古典籍OCR-Lite</h3>
  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
    <div>
      <img src="/assets/ndl-ocr.png" alt="NDL OCR結果の写し" class="border border-gray-300" style="width: 100%;" />
      <p style="font-size: 0.7em; margin-top: 10px;">文字認識結果（視覚的表示）</p>
    </div>
    <div>
      <img src="/assets/ndl-ocr-text.png" alt="NDL OCR結果の文章" class="border border-gray-300" style="width: 100%;" />
      <p style="font-size: 0.7em; margin-top: 10px;">テキスト出力（順序の不整合が発生）</p>
    </div>
  </div>header">
    <div class="slide-logos">
      <img src="/assets/sokendai.png" alt="SOKENDAI" />
      <img src="/assets/nii.png" alt="NII" />
    </div入れ替わり意味が通じない
  </p>
</section>

<!-- スライド13: Gemini 3 Flash比較 -->
<section>
  <div class="slide-header">
    <div class="slide-logos">
      <img src="/assets/sokendai.png" alt="SOKENDAI" />
      <img src="/assets/nii.png" alt="NII" />
    </div>
  </div>
  <h3>OCR結果例：Gemini 3 Flash</h3>
  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
    <div>
      <img src="/assets/gemini-3-flash.png" alt="Gemini 3 Flash OCR非併用" class="border border-gray-300" style="width: 100%;" />
      <p style="font-size: 0.7em; margin-top: 10px;"><strong>OCR非併用</strong>：配置順序は正しいが内容が大きく乖離</p>
    </div>
    <div>
      <img src="/assets/gemini-3-flash-ocr.png" alt="Gemini 3 Flash OCR併用" class="border border-gray-300" style="width: 100%;" />
      <p style="font-size: 0.7em; margin-top: 10px;"><strong>OCR併用</strong>：一部欠損はあるが概ね正確に認識</p>
    </div>
  </div>header">
    <div class="slide-logos">
      <img src="/assets/sokendai.png" alt="SOKENDAI" />
      <img src="/assets/nii.png" alt="NII" />
    </div
  </p>
</section>

<!-- スライド14: Gemini 3 Pro比較 -->
<section>
  <div class="slide-logos">
    <img src="/assets/sokendai.png" alt="SOKENDAI" />
    <img src="/assets/nii.png" alt="NII" />
  </div>
  <h3>OCR結果例：Gemini 3 Pro</h3>
  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
    <div>
      <img src="/assets/gemini-3-pro.png" alt="Gemini 3 Pro OCR非併用" class="border border-gray-300" style="width: 100%;" />
      <p style="font-size: 0.7em; margin-top: 10px;"><strong>OCR非併用</strong>：比較的正確に認識</p>
    </div>
    <div>
      <img src="/assets/gemini-3-pro-ocr.png" alt="Gemini 3 Pro OCR併用" class="border border-gray-300" style="width: 100%;" />
      <p style="fontheader">
    <div class="slide-logos">
      <img src="/assets/sokendai.png" alt="SOKENDAI" />
      <img src="/assets/nii.png" alt="NII" />
    </div
  <p style="margin-top: 20px; font-size: 0.85em;">
    <strong>Proモデルの特徴</strong>：OCR非併用でも高精度、併用でさらに改善
  </p>
</section>

<!-- スライド15: GPT-5.2比較 -->
<section>
  <div class="slide-logos">
    <img src="/assets/sokendai.png" alt="SOKENDAI" />
    <img src="/assets/nii.png" alt="NII" />
  </div>
  <h3>OCR結果例：GPT-5.2</h3>
  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
    <div>
      <img src="/assets/gpt-5.2.png" alt="GPT-5.2 OCR非併用" class="border border-gray-300" style="width: 100%;" />
      <p style="font-size: 0.7em; margin-top: 10px;"><strong>OCR非併用</strong>：「画像の解像度が低い」とエラー</p>
    </div>
    <div>
      <img src="/assets/gpt-5.2-ocr.png" alt="GPT-5.2 OCR併用" class="border border-gray-300" style="width: 100%;" />
      <p style="fontheader">
    <div class="slide-logos">
      <img src="/assets/sokendai.png" alt="SOKENDAI" />
      <img src="/assets/nii.png" alt="NII" />
    </div
  <p style="margin-top: 20px; font-size: 0.85em;">
    <strong>課題</strong>：解像度制約、順序の誤り、一部に誤補完が発生
  </p>
</section>

<!-- スライド16: ローカルモデル結果 -->
<section>
  <div class="slide-logos">
    <img src="/assets/sokendai.png" alt="SOKENDAI" />
    <img src="/assets/nii.png" alt="NII" />
  </div>
  <h3>OCR結果例：ローカルモデル</h3>
  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
    <div>
      <img src="/assets/gemma.png" alt="Gemma 3 OCR併用" class="border border-gray-300" style="width: 100%;" />
      <p style="font-size: 0.7em; margin-top: 10px;"><strong>Gemma 3 (27B)</strong>：OCR併用でも原文と殆ど合致せず</p>
    </div>
    <div>header">
    <div class="slide-logos">
      <img src="/assets/sokendai.png" alt="SOKENDAI" />
      <img src="/assets/nii.png" alt="NII" />
    </divop: 10px;"><strong>DeepSeek-R1 (70B)</strong>：OCR併用でも認識精度が極めて低い</p>
    </div>
  </div>
  <p style="margin-top: 20px; font-size: 0.85em;">
    <strong>結論</strong>：ローカルモデルは歴史資料に対して不十分な性能
  </p>
</section>

<!-- スライド17: 結論 -->
<section>
  <div class="slide-logos">
    <img src="/assets/sokendai.png" alt="SOKENDAI" />
    <img src="/assets/nii.png" alt="NII" />
  </div>
  <h3>結論</h3>
  <div style="font-size: 1.1em; margin: 40px 0;">
    <p class="fragment">マルチモーダルLLM（特に<strong>Gemini 3 Flash</strong>）と<br/>従来型OCRの<strong>併用</strong>が、</p>
    <p class="fragment" style="margin-top: 30px;">歴史的邦字新聞のテキスト化に<br/><strong>極めて有効</strong>であることを実証</p>
  </div>header">
    <div class="slide-logos">
      <img src="/assets/sokendai.png" alt="SOKENDAI" />
      <img src="/assets/nii.png" alt="NII" />
    </div
    <li>OCR併用により、LLMの性能が向上する傾向</li>
    <li>コストパフォーマンスの観点からも Gemini 3 Flash が最適</li>
    <li>ローカルモデルは現時点では実用困難</li>
  </ul>
  <p style="margin-top: 30px; font-size: 0.8em; font-style: italic;">
    ※本報告は1回の実験結果に基づく予備的検討であり、再現性の検証が今後必要
  </p>
</section>

<!-- スライド18: 今後の展望 -->
<section>
  <div class="slide-logos">
    <img src="/assets/sokendai.png" alt="SOKENDAI" />
    <img src="/assets/nii.png" alt="NII" />
  </div>
  <h3>今後の展望</h3>
  <h4>短期的な改善</h4>
  <ul>
    <li><strong>プロンプト設計の最適化</strong>：より詳細な指示による精度向上</li>
    <li><strong>再現性の検証</strong>：同一条件下での複数回試行</li>
    <li><strong>エラーパターンの分類</strong>：ハルシネーション、順序誤り等の体系的分析</li>
  </ul>
  <h4 style="margin-top: 30px;">中長期的な展開</h4>
  <ul>
    <li><strong>クラウドソーシング</strong>：人手による校正の実施</li>
    <li><strong>他の海外邦字新聞への適用</strong>：汎用性の検証</li>
    <li><strong>メタデータの付与</strong>：記事内容の意味的構造の分析</li>
    <li><strong>RDF化とLOD公開</strong>：Linked Open Dataとしての利活用</li>
  </ul>
  <div style="margin-top: 40px; font-size: 1.2em; text-align: center;">
    <p><strong>ご清聴ありがとうございました</strong></p>
  </div>
</section>
`;

export default slides;
