import xlsxwriter

# Create a workbook and add worksheets
workbook = xlsxwriter.Workbook('College_Management_Dropdownss.xlsx')
college_sheet = workbook.add_worksheet("College_Details")
course_sheet = workbook.add_worksheet("Courses")
year_sem_sheet = workbook.add_worksheet("Year_Semester")
academic_sheet = workbook.add_worksheet("Academic_Calendar")
subjects_sheet = workbook.add_worksheet("Subjects")
exams_sheet = workbook.add_worksheet("Exams")
fees_sheet = workbook.add_worksheet("Fees")

# Formatting
header_format = workbook.add_format({
    "bold": True, 
    "bg_color": "#D9E1F2", 
    "border": 1,
    "align": "center"
})

# College Details Sheet
college_data = [
    ["Karnataka College of Pharmacy", "Varthur Road, Bangalore, Karnataka 560087", 
     "+91-80-28511676", "info@kcp.edu.in", "KCP-001", "KCP"]
]

college_sheet.write_row("A1", [
    "College Name", "Address", "Phone Number", "Email", 
    "College Code", "Short Name"], header_format)
college_sheet.write_row("A2", college_data[0])

# Courses Sheet
courses = [
    ["KCP", "B.Pharm", "Bachelor of Pharmacy", 4],
    ["KCP", "D.Pharm", "Diploma in Pharmacy", 2],
    ["KCP", "M.Pharm", "Master of Pharmacy", 2],
    ["KCP", "Pharm.D", "Doctor of Pharmacy", 6]
]

course_sheet.write_row("A1", [
    "College Name", "Course Name", "Course Description", 
    "Duration (Years)"], header_format)

for row, course in enumerate(courses, start=2):
    course_sheet.write(row, 0, course[0])  # College Name
    course_sheet.write_row(row, 1, course[1:])  # Course Details

# Year/Semester Sheet
year_sem_data = [
    ["B.Pharm", "Year 1", "Semester 1"],
    ["B.Pharm", "Year 1", "Semester 2"],
    ["B.Pharm", "Year 2", "Semester 3"],
    ["B.Pharm", "Year 2", "Semester 4"],
    ["D.Pharm", "Year 1", "Semester 1"],
    ["D.Pharm", "Year 1", "Semester 2"]
]

year_sem_sheet.write_row("A1", [
    "Course Name", "Year", "Semester"], header_format)

for row, entry in enumerate(year_sem_data, start=2):
    year_sem_sheet.write_row(row, 0, entry)

# Academic Calendar Sheet
academic_data = [
    ["B.Pharm", "Year 1", "Semester 1", "2023-06-01", "2023-12-15", "Odd Semester"],
    ["D.Pharm", "Year 1", "Semester 1", "2023-06-01", "2023-12-15", "Foundation Course"]
]

academic_sheet.write_row("A1", [
    "Course Name", "Year", "Semester", 
    "Start Date", "End Date", "Description"], header_format)

for row, entry in enumerate(academic_data, start=2):
    academic_sheet.write_row(row, 0, entry)

# Subjects Sheet
subjects_data = {
    "B.Pharm": ["Pharmaceutics", "Pharmacology", "Pharmaceutical Chemistry", 
                "Pharmacognosy", "Hospital Pharmacy"],
    "D.Pharm": ["Pharmacy Practice", "Biochemistry", "Pathophysiology", 
                "Pharmacotherapeutics", "Clinical Pharmacy"]
}

subjects_sheet.write_row("A1", [
    "College Name", "Course Name", "Year/Semester", 
    "Subject Name", "Subject Code"], header_format)

row = 2
for course, subjects in subjects_data.items():
    for idx, subject in enumerate(subjects, start=1):
        subjects_sheet.write(row, 0, college_data[0][0])  # College Name
        subjects_sheet.write(row, 1, course)
        subjects_sheet.write(row, 3, subject)
        subjects_sheet.write(row, 4, f"SUB-{course[:3]}-{idx:03}")
        row += 1

# Exams Sheet
exams_data = [
    ["Internal 1", "2023-06-15", 100],
    ["Midterm", "2023-09-15", 100],
    ["Final Exam", "2023-12-10", 100]
]

exams_sheet.write_row("A1", [
    "College Name", "Course Name", "Year/Semester", 
    "Exam Name", "Date", "Max Marks"], header_format)

row = 2
for exam in exams_data:
    exams_sheet.write_row(row, 0, [college_data[0][0], "B.Pharm", "Year 1 - Semester 1"] + exam)
    row += 1

# Fees Sheet
fees_data = [
    ["B.Pharm", "Year 1", "Tuition Fee", 85000, "2023-06-30"],
    ["B.Pharm", "Year 1", "Lab Fee", 15000, "2023-06-30"],
    ["D.Pharm", "Year 1", "Tuition Fee", 60000, "2023-06-30"]
]

fees_sheet.write_row("A1", [
    "College Name", "Course Name", "Year/Semester", 
    "Fee Type", "Amount (₹)", "Due Date", "Payment Status"], header_format)

row = 2
for fee in fees_data:
    fees_sheet.write_row(row, 0, [college_data[0][0]] + fee)
    row += 1

# Dynamic Dropdowns
def add_dropdown(sheet, cell_range, source):
    sheet.data_validation(cell_range, {
        "validate": "list",
        "source": source,
        "error_message": "Please select from the list"
    })

# Dynamic named ranges
college_range = "=College_Details!$A$2:$A$100"
course_range = "=Courses!$B$2:$B$100"
year_sem_range = "=Year_Semester!$B$2:$B$100"
fee_types = ['Exam Fee', 'College Fee', 'Hostel Fee', 'Transport Fee']

# Adding dynamic dropdowns
add_dropdown(course_sheet, "A2:A100", college_range)
add_dropdown(subjects_sheet, "A2:A100", college_range)
add_dropdown(exams_sheet, "A2:A100", college_range)
add_dropdown(fees_sheet, "A2:A100", college_range)

add_dropdown(subjects_sheet, "B2:B100", course_range)
add_dropdown(exams_sheet, "B2:B100", course_range)
add_dropdown(fees_sheet, "B2:B100", course_range)
add_dropdown(year_sem_sheet, "A2:A100", course_range)

add_dropdown(subjects_sheet, "C2:C100", year_sem_range)
add_dropdown(exams_sheet, "C2:C100", year_sem_range)
add_dropdown(fees_sheet, "C2:C100", year_sem_range)
add_dropdown(academic_sheet, "C2:C100", year_sem_range)

# Fee Type dropdown in Fees Sheet
add_dropdown(fees_sheet, "D2:D100", fee_types)

# Finalize and save the workbook
workbook.close()
