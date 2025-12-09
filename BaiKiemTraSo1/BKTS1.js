const SchoolSystem = {
    danhSach: [],
    soLuongHocSinh: 0,
  
    // Tạo mã học sinh duy nhất dựa trên số thứ tự lớn nhất
    taoMaHocSinh() {
      const nam = new Date().getFullYear();
  
      let maxSTT = 0;
      for (const hs of this.danhSach) {
        const stt = Number(hs.maHS.slice(-3));
        if (stt > maxSTT) maxSTT = stt;
      }
  
      const sttMoi = String(maxSTT + 1).padStart(3, "0");
      return `ma${nam}${sttMoi}`;
    },
  
    // Khởi tạo dữ liệu ban đầu
    khoiTao(data = []) {
      this.danhSach = Array.isArray(data) ? [...data] : [];
      this.soLuongHocSinh = this.danhSach.length;
    },
  
    // Thêm học sinh mới
    themHocSinh(dsHS = []) {
      if (!Array.isArray(dsHS)) return false;
  
      for (const hs of dsHS) {
        if (!hs || typeof hs !== "object") continue;
  
        const maHS = this.taoMaHocSinh();
        const hocSinhMoi = {
          maHS,
          ...hs,
          diemTB: Number(hs.diemTB || 0),
        };
  
        this.danhSach.push(hocSinhMoi);
        this.soLuongHocSinh++;
      }
  
      return true;
    },
  
    // Tìm học sinh theo mã
    timHocSinh(maHS) {
      return this.danhSach.find(hs => hs.maHS === maHS) || null;
    },
  
    // Cập nhật thông tin học sinh
    capNhatThongTin(maHS, duLieuMoi = {}) {
      const hs = this.timHocSinh(maHS);
      if (!hs) return false;
  
      delete duLieuMoi.maHS;
      Object.assign(hs, duLieuMoi);
      return true;
    },
  
    // Xóa học sinh theo mã
    xoaHocSinh(maHS) {
      const index = this.danhSach.findIndex(hs => hs.maHS === maHS);
      if (index === -1) return false;
  
      this.danhSach.splice(index, 1);
      this.soLuongHocSinh--;
      return true;
    },
  
    // Danh sách học sinh theo lớp
    layDanhSachTheoLop(tenLop) {
      return this.danhSach.filter(hs => hs.lopHoc === tenLop);
    },
  
    // Thống kê học lực
    thongKeHocLuc() {
      return {
        xuatSac: this.danhSach.filter(hs => hs.diemTB >= 9),
        gioi: this.danhSach.filter(hs => hs.diemTB >= 8 && hs.diemTB < 9),
        kha: this.danhSach.filter(hs => hs.diemTB >= 6.5 && hs.diemTB < 8),
        trungBinh: this.danhSach.filter(hs => hs.diemTB >= 5 && hs.diemTB < 6.5),
        kem: this.danhSach.filter(hs => hs.diemTB < 5),
      };
    },
  
    // Sắp xếp theo điểm TB
    sapXepTheoDiem(kieu = "tang") {
      const copy = [...this.danhSach];
  
      if (kieu === "tang") {
        return copy.sort((a, b) => a.diemTB - b.diemTB);
      }
      if (kieu === "giam") {
        return copy.sort((a, b) => b.diemTB - a.diemTB);
      }
  
      throw new Error("Kiểu sắp xếp không hợp lệ! Chỉ nhận 'tang' hoặc 'giam'.");
    },
  };
  