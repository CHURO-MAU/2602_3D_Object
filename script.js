// ========================================
// 3Dオブジェクトを作ってみよう - Three.js 体験ワーク
// ========================================

// ========== 1. シーン・カメラ・レンダラーの作成 ==========

// シーン（舞台）を作成
const scene = new THREE.Scene();
// 背景色は設定せず、HTMLのグラデーション背景を活かす

// カメラ（視点）を作成
const camera = new THREE.PerspectiveCamera(
  75,                                      // 視野角（度）
  window.innerWidth / window.innerHeight,  // アスペクト比
  0.1,                                     // 最も近い描画距離
  1000                                     // 最も遠い描画距離
);
camera.position.z = 10; // カメラを手前に配置（全体が見やすい距離）
camera.position.y = 5;  // カメラを少し上に配置（見下ろす視点）

// レンダラー（映写機）を作成
const renderer = new THREE.WebGLRenderer({
  antialias: true,  // アンチエイリアス有効（滑らかな描画）
  alpha: true       // 透明背景を有効化（HTMLの背景が透けて見える）
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true; // 影を有効化
document.getElementById('canvas-container').appendChild(renderer.domElement);

// ========== 環境マップの設定（鏡面反射用） ==========
const pmremGenerator = new THREE.PMREMGenerator(renderer);
pmremGenerator.compileEquirectangularShader();

// RoomEnvironmentで簡易的な環境を生成
const environment = new THREE.RoomEnvironment();
const envMap = pmremGenerator.fromScene(environment).texture;

// シーンに環境マップを適用（金属マテリアルが反射する）
scene.environment = envMap;

console.log('✅ 環境マップを設定しました！');

// ========== 2. OrbitControls（マウス操作）の設定 ==========
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; // 滑らかな動き
controls.dampingFactor = 0.05;

// ========== 3. ライト（照明）の設定 ==========

// 環境光（全体を明るくする）
// 💡 影を見やすくするため、環境光は弱めに設定
const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambientLight);

// スポットライト（特定の方向を照らす光）
const spotLight = new THREE.SpotLight(0x0088ff, 1.5); // 青色のスポットライト
spotLight.position.set(5, 5, 5);
spotLight.castShadow = true; // 影を落とす

// スポットライトの特性を設定
spotLight.angle = Math.PI / 6;  // 照射角度（30度）
spotLight.penumbra = 0.3;       // ぼかし具合（0-1、大きいほどぼける）
spotLight.distance = 50;        // 照射距離
spotLight.decay = 2;            // 減衰率（現実的な光の減衰）

// 影の品質を設定（解像度を上げる）
spotLight.shadow.mapSize.width = 2048;
spotLight.shadow.mapSize.height = 2048;

// シャドウカメラの範囲を調整（影が切れないように）
spotLight.shadow.camera.near = 0.5;
spotLight.shadow.camera.far = 50;

scene.add(spotLight);

// ========== 4. 床の作成（影を受けるため） ==========
const floorGeometry = new THREE.PlaneGeometry(20, 20);
const floorMaterial = new THREE.MeshStandardMaterial({ color: 0x808080 });
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2; // 90度回転（水平にする）
floor.position.y = -2;
floor.receiveShadow = true; // 影を受ける
scene.add(floor);

// ====================================
// Step 1: 3Dオブジェクト（立方体）を作る
// ====================================
// ⚠️ Step 1を実行する場合は、下のコメントを外してください（行頭の /*  */を削除）

/*
// ① ジオメトリ（形状）を作る
const geometry = new THREE.BoxGeometry(2, 2, 2);

// ② マテリアル（色・質感）を作る
const material = new THREE.MeshStandardMaterial({
  color: 0xff6b6b,  // 赤色
  // metalness: 0.3,   // 金属っぽさ（0-1）
  // roughness: 0.3    // 粗さ（0-1、小さいほど光沢が出る）
});

// ③ メッシュ（形状+質感）を作る
const cube = new THREE.Mesh(geometry, material);
cube.castShadow = true; // 影を落とす設定

// ④ 立方体のエッジ（辺）を追加（輪郭を強調）
const edges = new THREE.EdgesGeometry(geometry);
const lineMaterial = new THREE.LineBasicMaterial({
  color: 0x000000,  // 線の色（黒）
  linewidth: 2      // 線の太さ（一部ブラウザでは効かない場合あり）
});
const lineSegments = new THREE.LineSegments(edges, lineMaterial);
cube.add(lineSegments); // 立方体に線を追加（親子関係を作る）

// ⑤ シーンに追加する
scene.add(cube);

// 初回レンダリング（画面に描画）
renderer.render(scene, camera);
*/


// ====================================
// Step 2: 形と色を変えてみよう
// ====================================
// 【課題1】BoxGeometry のサイズを変えてみよう
// BoxGeometry(幅, 高さ, 奥行き)
// 例: BoxGeometry(4, 2, 2)  → 横長の直方体
// 例: BoxGeometry(1, 5, 1)  → 縦長の直方体（柱のような形）
// 例: BoxGeometry(3, 3, 3)  → 大きな立方体

// 【課題2】マテリアルの色を変えてみよう
// color: 0xff6b6b  ← この部分を変更
//
// 【よく使う色のサンプル】
// 0xff0000 = 赤
// 0x00ff00 = 緑
// 0x0000ff = 青
// 0xffff00 = 黄色
// 0xff00ff = マゼンタ（ピンク）
// 0x00ffff = シアン（水色）
// 0xffffff = 白
// 0x000000 = 黒
// 0xff6b6b = 優しい赤
// 0x4ecdc4 = ターコイズ
// 0xffe66d = 明るい黄色

// 【課題3】質感を変えてみよう
// metalness: 0.5  ← 金属っぽさ（0〜1）
//   0.0 = プラスチックのような質感
//   0.5 = やや金属的
//   1.0 = 完全に金属（ピカピカ）
//
// roughness: 0.3  ← 粗さ（0〜1）
//   0.0 = つるつる（鏡のように反射）
//   0.5 = 適度な粗さ
//   1.0 = ザラザラ（反射しない）

// 【探究ポイント】
// - metalness を 1.0、roughness を 0.0 にすると、鏡のような立方体になる
// - metalness を 0.0、roughness を 1.0 にすると、マットな質感になる
// - 色と質感の組み合わせで、金属、プラスチック、石など様々な素材を表現できる


// ====================================
// 6. アニメーション（パラパラ漫画のように動かす）
// ====================================
/*
function animate() {
    requestAnimationFrame(animate); // 1秒間に60回この関数を呼ぶ

    // OrbitControlsを更新（マウス操作を反映）
    controls.update();

    // シーンを描画
    renderer.render(scene, camera);
}

// アニメーション開始
animate();
*/

// ========== 7. ウィンドウリサイズ対応 ==========
window.addEventListener('resize', () => {
  // カメラのアスペクト比を更新
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  // レンダラーのサイズを更新
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ====================================
// Step 3: 3Dモデルを表示させよう
// ====================================

// ⚠️ Step 3を実行する場合は、下のコメントを外してください（行頭の /*  */を削除）
//    モデルファイルのパスは、サンプルモデルフォルダ内のファイル名を確認して記入してください

/*
const loader = new THREE.GLTFLoader();

loader.load(
  '____________________', // 【穴埋め】モデルファイルのパスを記入
                          // 例: '../サンプルモデル/wooden_crate/wooden_crate_01_1k.gltf'
  function (gltf) {
    // 読み込み成功時の処理
    const model = gltf.scene;

    // 位置を調整（立方体の隣に配置）
    model.position.set(3, 0, 0);

    // サイズを調整（2倍に拡大）
    model.scale.set(2, 2, 2);

    // シーンに追加
    scene.add(model);

    // モデル内のすべてのメッシュに影の設定を適用
    // GLTFモデルは階層構造なので、traverse()で全メッシュを探索
    model.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;    // 影を投げる
        child.receiveShadow = true; // 影を受ける
      }
    });

    console.log('✅ モデル読み込み成功！');
    renderer.render(scene, camera); // 再描画
  },

  function (xhr) {
    // 読み込み中の進捗表示
    console.log((xhr.loaded / xhr.total * 100) + '% loaded');
  },

  function (error) {
    // エラー時の処理
    console.error('❌ モデル読み込み失敗:', error);
  }
);
*/

// 【課題】モデルの位置とサイズを変えてみよう
// model.position.set(x, y, z)
//   x: 左右の位置（負の値で左、正の値で右）
//   y: 上下の位置（負の値で下、正の値で上）
//   z: 手前奥の位置（負の値で手前、正の値で奥）
//
// model.scale.set(x, y, z)
//   x, y, z: それぞれの軸の拡大率（1.0 = 元のサイズ）
//   例: scale.set(3, 3, 3) → 3倍に拡大
//   例: scale.set(0.5, 0.5, 0.5) → 半分に縮小
//   例: scale.set(2, 1, 1) → 横方向のみ2倍に伸ばす


// ====================================
// 【発展】自由制作（ChatGPT活用）
// ====================================
// AIに聞いてみよう！
// ChatGPTに「Three.jsで〇〇を作りたい」と相談すると、
// より高度な3Dシーンを作ることができます。

// 【ChatGPTへの質問例】
// 「Three.jsで立方体を回転させるアニメーションを追加したい」
// 「Three.jsで複数のオブジェクトをランダムに配置したい」
// 「Three.jsで球体が跳ねるアニメーションを作りたい」
// 「Three.jsでマウスカーソルに追従する光を作りたい」

// ========== 完成！ ==========
console.log('🎉 Three.jsの3D空間が起動しました！');
console.log('💡 ヒント: マウスで視点を操作できます！');
