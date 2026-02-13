# 3Dオブジェクトを作ってみよう - Three.js 体験ワーク

## 📁 ファイル構成

```
生徒配布用_テンプレート/
├── index.html   ← ブラウザで開くファイル
├── script.js    ← 3Dの設定を書くファイル（ここを編集します）
└── README.md    ← このファイル
```

## 🚀 最初の確認（Step 0）

### 1. VS Codeで開く

```bash
# このフォルダをVS Codeで開く
cd /path/to/生徒配布用_テンプレート
code .
```

### 2. Live Serverで開く

**重要**: HTMLファイルをダブルクリックではなく、Live Serverで開いてください。

1. VS Codeで `index.html` を開く
2. 右下の「**Go Live**」ボタンをクリック
3. ブラウザで `http://127.0.0.1:5500/index.html` が自動的に開く

### 3. 確認すること

画面に **灰色の床** が表示されていれば成功です！

#### マウス操作
- **ドラッグ**: 視点を回転
- **ホイール**: ズームイン/アウト
- **右クリック+ドラッグ**: 視点を移動

**ポイント**: 今は床だけが表示されています。これから立方体（3D図形）を作っていきます！

### 4. エラーが出た場合

#### 画面が真っ暗
- ブラウザのコンソール（F12キー）でエラーを確認
- `chrome://gpu` でGPUが有効か確認（WSL2の場合）

#### 床が見えない
- Live Serverが起動しているか確認（右下に「Port: 5500」と表示）
- カメラの位置が悪い可能性があります（script.jsの`camera.position`を確認）

---

## ✏️ ワークの進め方

### Step 1: 3Dオブジェクト（立方体）を作る

`script.js` の **56-92行目** にある Step 1 のコードのコメントを外します。

#### 手順

1. **56-92行目を探す**
   - 「Step 1: 3Dオブジェクト（立方体）を作る」というコメントがあります

2. **コメントアウトを解除する**
   - `/*` と `*/` を削除します
   - または、該当範囲を選択して `Cmd+/`（Mac）/ `Ctrl+/`（Windows）

3. **ブラウザをリロード**
   - F5キーを押すか、ブラウザの更新ボタンをクリック
   - **緑色の立方体**が表示されます！

#### 表示される内容
```javascript
// ① ジオメトリ（形状）を作る
const geometry = new THREE.BoxGeometry(2, 2, 2);

// ② マテリアル（色・質感）を作る
const material = new THREE.MeshStandardMaterial({
  color: 0x00ff88,  // 緑色
  metalness: 0.5,   // 金属っぽさ（0-1）
  roughness: 0.3    // 粗さ（0-1、小さいほど光沢が出る）
});

// ③ メッシュ（形状+質感）を作る
const cube = new THREE.Mesh(geometry, material);
cube.castShadow = true; // 影を落とす設定

// ④ 立方体のエッジ（辺）を追加（輪郭を強調）
const edges = new THREE.EdgesGeometry(geometry);
const lineMaterial = new THREE.LineBasicMaterial({
  color: 0x000000,  // 線の色（黒）
  linewidth: 2
});
const lineSegments = new THREE.LineSegments(edges, lineMaterial);
cube.add(lineSegments);

// ⑤ シーンに追加する
scene.add(cube);

// 初回レンダリング（画面に描画）
renderer.render(scene, camera);
```

---

### Step 2: 形と色を変えてみよう

`script.js` の **95-138行目** に、変更のヒントが書かれています。

#### 【課題1】サイズを変えてみよう

```javascript
// 変更前
const geometry = new THREE.BoxGeometry(2, 2, 2);

// 変更例
const geometry = new THREE.BoxGeometry(4, 2, 2);  // 横長の直方体
const geometry = new THREE.BoxGeometry(1, 5, 1);  // 縦長の直方体
```

#### 【課題2】色を変えてみよう

```javascript
// 変更前
color: 0x00ff88,  // 緑色

// 変更例
color: 0xff0000,  // 赤
color: 0x0000ff,  // 青
color: 0xffff00,  // 黄色
color: 0xff6b6b,  // 優しい赤
```

#### 【課題3】質感を変えてみよう

```javascript
// 金属っぽく（ピカピカ）
metalness: 1.0,
roughness: 0.0

// マットに（反射しない）
metalness: 0.0,
roughness: 1.0
```

**ヒント**: script.js の Step 2 セクションに、もっと詳しい説明があります！

---

### Step 3: 3Dモデルを表示させよう

`script.js` の **168-217行目** にある Step 3 のコードのコメントを外します。

#### 手順

1. **168-217行目を探す**
   - 「Step 3: 3Dモデルを表示させよう」というコメントがあります

2. **コメントアウトを解除する**
   - `/*` と `*/` を削除します

3. **モデルファイルのパスを記入**
   - `____________________` の部分に、実際のパスを記入
   - 例: `'../サンプルモデル/wooden_crate/wooden_crate_01_1k.gltf'`

4. **ブラウザをリロード**
   - F5キーを押す
   - コンソール（F12キー）で「✅ モデル読み込み成功！」と表示されればOK

#### サンプルモデルのパス例

```
../サンプルモデル/wooden_crate/wooden_crate_01_1k.gltf
../サンプルモデル/utility_box_02_1k.gltf/utility_box_02_1k.gltf
```

---

## 🎨 発展課題

### ChatGPTを活用してみよう

script.js の最後に「【発展】自由制作（ChatGPT活用）」セクションがあります。

#### ChatGPTへの質問例
- 「Three.jsで立方体を回転させるアニメーションを追加したい」
- 「Three.jsで複数のオブジェクトをランダムに配置したい」
- 「Three.jsで球体が跳ねるアニメーションを作りたい」

---

## 📚 参考リンク

- [Three.js 公式ドキュメント](https://threejs.org/docs/)
- [Three.js Examples](https://threejs.org/examples/)
- [Poly Haven（無料3Dモデル）](https://polyhaven.com/)

---

## 💡 困ったときは

### エラーの確認方法
1. ブラウザで F12キー を押す
2. 「Console」タブを開く
3. 赤いエラーメッセージを確認

### よくあるエラー
- **立方体が表示されない** → コメントアウトを正しく外せているか確認
- **モデルが表示されない** → パスが正しいか、Live Serverで開いているか確認
- **画面が動かない** → animate 関数のコメントを外しているか確認

### AIに質問する例
- 「Three.jsで立方体が表示されない原因を教えて」
- 「Three.jsでモデルの位置を変える方法を教えて」
- 「Three.jsで複数のオブジェクトを配置する方法を教えて」
