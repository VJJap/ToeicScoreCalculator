def calculate_toeic():
    print("--- ระบบคำนวณคะแนน TOEIC และระดับ CEFR ---")

    try:
        # 1. รับค่าจำนวนข้อที่ทำถูก (เต็มพาร์ทละ 100 ข้อ)
        raw_listening = int(input("กรอกจำนวนข้อที่ทำถูกในพาร์ท Listening (0-100): "))
        raw_reading = int(input("กรอกจำนวนข้อที่ทำถูกในพาร์ท Reading (0-100): "))

        # ตรวจสอบว่ากรอกข้อมูลถูกต้องหรือไม่
        if not (0 <= raw_listening <= 100) or not (0 <= raw_reading <= 100):
            print("ข้อผิดพลาด: กรุณากรอกจำนวนข้อที่ทำถูกให้อยู่ในช่วง 0 ถึง 100")
            return

        # 2. คำนวณคะแนนดิบเป็นคะแนนจริง (Scaled Score)
        # ใช้สูตรเทียบสัดส่วนแบบกลางๆ (จำกัดคะแนนสูงสุดที่ 495 และต่ำสุดที่ 5 ตามเกณฑ์ TOEIC)
        # ปัดเศษให้ลงท้ายด้วย 0 หรือ 5
        listening_score = max(5, min(495, int(round((raw_listening * 4.95) / 5) * 5)))
        reading_score = max(5, min(495, int(round((raw_reading * 4.95) / 5) * 5)))

        # ถ้านักเรียนทำไม่ได้เลย (0 ข้อ) จะได้คะแนนพื้นฐานคือ 5 คะแนน
        if raw_listening == 0: listening_score = 5
        if raw_reading == 0: reading_score = 5

        total_score = listening_score + reading_score

        # 3. ประเมินระดับ CEFR ตามเกณฑ์มาตรฐานของ ETS
        if total_score >= 945:
            cefr_level = "C1 (Proficient)"
            description = "ใช้งานภาษาอังกฤษได้อย่างคล่องแคล่วและเป็นธรรมชาติในทุกสถานการณ์"
        elif total_score >= 785:
            cefr_level = "B2 (Upper Intermediate)"
            description = "สื่อสารและเข้าใจเนื้อหาที่ซับซ้อนได้ดี ทำงานในสภาพแวดล้อมภาษาอังกฤษได้"
        elif total_score >= 550:
            cefr_level = "B1 (Intermediate)"
            description = "สื่อสารในชีวิตประจำวันและการทำงานทั่วไปได้ เข้าใจประเด็นหลักของเรื่องได้ชัดเจน"
        elif total_score >= 225:
            cefr_level = "A2 (Elementary)"
            description = "สื่อสารประโยคพื้นฐานง่ายๆ ที่คุ้นเคยในชีวิตประจำวันได้"
        elif total_score >= 120:
            cefr_level = "A1 (Beginner)"
            description = "เข้าใจคำศัพท์และวลีที่ง่ายมากๆ แนะนำตัวและถามตอบเรื่องส่วนตัวเบื้องต้นได้"
        else:
            cefr_level = "Below A1"
            description = "ระดับเริ่มต้น ควรปูพื้นฐานคำศัพท์และไวยากรณ์เบื้องต้นใหม่"

        # 4. แสดงผล
        print("\n=== ผลการประเมินคะแนน TOEIC ===")
        print(f"จำนวนข้อที่ถูก: Listening {raw_listening}/100 | Reading {raw_reading}/100")
        print(f"คะแนนที่ได้:    Listening {listening_score}/495 | Reading {reading_score}/495")
        print(f"คะแนนรวม:      {total_score} / 990")
        print(f"ระดับ CEFR:    {cefr_level}")
        print(f"คำอธิบาย:      {description}")
        print("===============================")
        print("*หมายเหตุ: การแปลงคะแนนนี้เป็นการประมาณการแบบกลางๆ (Approximation) คะแนนจริงอาจบวกลบเล็กน้อยขึ้นอยู่กับความยากง่ายของข้อสอบในแต่ละรอบ")

    except ValueError:
        print("ข้อผิดพลาด: กรุณากรอกเป็นตัวเลขจำนวนเต็มเท่านั้น")

# สั่งรันโปรแกรม
if __name__ == "__main__":
    calculate_toeic()