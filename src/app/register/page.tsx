"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  MenuItem,
  Box,
  Link,
} from "@mui/material";

type FormData = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  dob: string;
  address: string;
  province: string;
  gender: string;
};

const provinces = [
  "กรุงเทพมหานคร",
  "กระบี่",
  "กาญจนบุรี",
  "กาฬสินธุ์",
  "กำแพงเพชร",
  "ขอนแก่น",
  "จันทบุรี",
  "ฉะเชิงเทรา",
  "ชลบุรี",
  "ชัยนาท",
  "ชัยภูมิ",
  "ชุมพร",
  "เชียงราย",
  "เชียงใหม่",
  "ตรัง",
  "ตราด",
  "ตาก",
  "นครนายก",
  "นครปฐม",
  "นครพนม",
  "นครราชสีมา",
  "นครศรีธรรมราช",
  "นครสวรรค์",
  "นนทบุรี",
  "นราธิวาส",
  "น่าน",
  "บึงกาฬ",
  "บุรีรัมย์",
  "ปทุมธานี",
  "ประจวบคีรีขันธ์",
  "ปราจีนบุรี",
  "ปัตตานี",
  "พระนครศรีอยุธยา",
  "พะเยา",
  "พังงา",
  "พัทลุง",
  "พิจิตร",
  "พิษณุโลก",
  "เพชรบุรี",
  "เพชรบูรณ์",
  "แพร่",
  "ภูเก็ต",
  "มหาสารคาม",
  "มุกดาหาร",
  "แม่ฮ่องสอน",
  "ยโสธร",
  "ยะลา",
  "ร้อยเอ็ด",
  "ระนอง",
  "ระยอง",
  "ราชบุรี",
  "ลพบุรี",
  "ลำปาง",
  "ลำพูน",
  "เลย",
  "ศรีสะเกษ",
  "สกลนคร",
  "สงขลา",
  "สตูล",
  "สมุทรปราการ",
  "สมุทรสงคราม",
  "สมุทรสาคร",
  "สระแก้ว",
  "สระบุรี",
  "สิงห์บุรี",
  "สุโขทัย",
  "สุพรรณบุรี",
  "สุราษฎร์ธานี",
  "สุรินทร์",
  "หนองคาย",
  "หนองบัวลำภู",
  "อ่างทอง",
  "อำนาจเจริญ",
  "อุดรธานี",
  "อุตรดิตถ์",
  "อุทัยธานี",
  "อุบลราชธานี",
];

export default function RegisterForm() {
  const [form, setForm] = useState<FormData>({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    dob: "",
    address: "",
    province: "",
    gender: "",
  });

  const validateForm = (): string | null => {
    if (!form.email.includes("@")) return "กรุณากรอกอีเมลให้ถูกต้อง";
    if (form.password.length < 8 || !/\d/.test(form.password) || !/[A-Za-z]/.test(form.password)) {
      return "รหัสผ่านต้องไม่น้อยกว่า 8 ตัว และมีทั้งตัวเลขและตัวอักษร";
    }
    if (!form.firstName || !form.lastName) return "กรุณากรอกชื่อและนามสกุล";
    if (!form.dob || isNaN(Date.parse(form.dob))) return "กรุณากรอกวันเดือนปีเกิดให้ถูกต้อง";
    if (!provinces.includes(form.province)) return "กรุณากรอกจังหวัดให้ถูกต้อง";
    if (!["ชาย", "หญิง", "ไม่ระบุ"].includes(form.gender)) return "กรุณาเลือกเพศ";
    return null;
  };

  const handleSubmit = () => {
    const error = validateForm();
    if (error) {
      alert(error);
    } else {
      alert("ลงทะเบียนสำเร็จ!");
      console.log("ข้อมูลผู้ลงทะเบียน:", form);
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#111"
    >
      <Card sx={{ maxWidth: 400, width: "100%", p: 2 }}>
        <CardContent>
          <Typography variant="h5" align="center" gutterBottom>
            ฟอร์มลงทะเบียน
          </Typography>

          <TextField
            label="อีเมล"
            fullWidth
            margin="normal"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <TextField
            label="รหัสผ่าน"
            type="password"
            fullWidth
            margin="normal"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <TextField
            label="ชื่อ"
            fullWidth
            margin="normal"
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          />

          <TextField
            label="นามสกุล"
            fullWidth
            margin="normal"
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          />

          <TextField
            label="วันเดือนปีเกิด"
            type="date"
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
            value={form.dob}
            onChange={(e) => setForm({ ...form, dob: e.target.value })}
          />

          <TextField
            label="ที่อยู่"
            fullWidth
            margin="normal"
            multiline
            rows={2}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />

          <TextField
            select
            label="จังหวัด"
            fullWidth
            margin="normal"
            value={form.province}
            onChange={(e) => setForm({ ...form, province: e.target.value })}
          >
            {provinces.map((p) => (
              <MenuItem key={p} value={p}>
                {p}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="เพศ"
            fullWidth
            margin="normal"
            value={form.gender}
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
          >
            <MenuItem value="ชาย">ชาย</MenuItem>
            <MenuItem value="หญิง">หญิง</MenuItem>
            <MenuItem value="ไม่ระบุ">ไม่ระบุ</MenuItem>
          </TextField>

          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 2, py: 1 }}
            onClick={handleSubmit}
          >
            ลงทะเบียน
          </Button>

          <Typography variant="body2" align="center" sx={{ mt: 2 }}>
            มีบัญชีแล้วใช่ไหม?{" "}
            <Link href="/login" underline="hover">
              เข้าสู่ระบบ
            </Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
