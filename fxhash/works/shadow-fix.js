// planet, watercolor 전용 보정. 원본 번들은 수정하지 않는다.
// 원본은 불투명한 윤곽선 이미지를 screen/lighter/difference로 겹칠 때 흰 그림자(shadowBlur)를 켜 둔다.
// 현재 Chrome은 이 그림자까지 합성해서 그림 전체가 하얗게 덮이므로, 이때만 그림자를 끈다.
(function () {
  var P = CanvasRenderingContext2D.prototype, draw = P.drawImage;
  P.drawImage = function () {
    if (this.globalCompositeOperation === 'source-over') return draw.apply(this, arguments);
    var color = this.shadowColor;
    this.shadowColor = 'transparent';
    try { return draw.apply(this, arguments); } finally { this.shadowColor = color; }
  };
})();
