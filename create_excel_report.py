#!/usr/bin/env python3
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

# Test data
test_cases = [
    # Positive cases
    ('Pos_Fun_0001', 'Convert simple present tense sentence', 'Positive', 'S', 'naan veetuku porean', 'நான் வீட்டுக்கு போறேன்', 'Pass', 'Simple sentence, present tense'),
    ('Pos_Fun_0002', 'Convert compound sentence with conjunction', 'Positive', 'M', 'naan veetuku pore aana ennai seekiram call pannanum nee', 'நான் வீட்டுக்கு போறேன் ஆனா என்னை சீக்கிரம் கால் பண்ணனும் நீ', 'Pass', 'Compound with conjunction'),
    ('Pos_Fun_0003', 'Convert short request phrase', 'Positive', 'S', 'thayavu seida konjam help kudu', 'தயாவு செய்த கஞ்சம் help குடு', 'Pass', 'Request form'),
    ('Pos_Fun_0004', 'Convert interrogative question form', 'Positive', 'S', 'nee epdi irukke?', 'நீ எப்டி இருக்க?', 'Pass', 'Question with punctuation'),
    ('Pos_Fun_0005', 'Convert command and imperative sentence', 'Positive', 'S', 'seekiram vaa', 'சீக்கிரம் வா', 'Pass', 'Imperative command'),
    ('Pos_Fun_0006', 'Convert past tense expression', 'Positive', 'S', 'naan poittean nethu', 'நான் போட்டேன் நெது', 'Pass', 'Past tense'),
    ('Pos_Fun_0007', 'Convert future tense sentence', 'Positive', 'S', 'naan naalaikku varuvean', 'நான் நாளைக்கு வருவேன்', 'Pass', 'Future tense'),
    ('Pos_Fun_0008', 'Convert negative form expression', 'Positive', 'S', 'nee pannala', 'நீ பண்ணல', 'Pass', 'Negative form'),
    ('Pos_Fun_0009', 'Convert common greeting expression', 'Positive', 'S', 'vanakkam!', 'வணக்கம்!', 'Pass', 'Greeting with punctuation'),
    ('Pos_Fun_0010', 'Convert plural pronoun with verb agreement', 'Positive', 'S', 'naanga varuvom', 'நாங்க வருவோம்', 'Pass', 'Plural pronoun'),
    ('Pos_Fun_0011', 'Convert complex sentence with condition', 'Positive', 'M', 'nee vanthaa ennai call panni enakku important aadanum nee', 'நீ வந்தா என்னை கால் பண்ணி எனக்கு important ஆனும் நீ', 'Pass', 'Complex conditional'),
    ('Pos_Fun_0012', 'Convert mixed Thanglish with places and brands', 'Positive', 'M', 'naan Chennai la McDonald\'s ku poren apram email send pannuven Google office irundhu', 'நான் Chennai ல McDonald\'s கு போறேன் அப்றம் email send பண்ணுவேன் Google office இருந்து', 'Pass', 'Places and brands preserved'),
    ('Pos_Fun_0013', 'Convert repeated word expression for emphasis', 'Positive', 'M', 'seekiram seekiram vaa office la work irundhu night 9 clock varaikum stay pannanum', 'சீக்கிரம் சீக்கிரம் வா office ல work இருந்து night 9 clock வரைக்கும் stay பண்ணனும்', 'Pass', 'Repeated words for emphasis'),
    ('Pos_Fun_0014', 'Convert sentence with English abbreviations', 'Positive', 'S', 'naan Dr. Kumar kitta poi ASAP varuvean', 'நான் Dr. Kumar கிட்ட போய் ASAP வருவேன்', 'Pass', 'Abbreviations'),
    ('Pos_Fun_0015', 'Convert sentence with date, time and currency', 'Positive', 'M', 'meeting 15/01/2026 kulla morning 10:30 AM ku naan Rs 500 kudukkanum', 'meeting 15/01/2026 கூல்ல morning 10:30 AM கு நான் Rs 500 குடுக்கனும்', 'Pass', 'Date, time, currency formats'),
    ('Pos_Fun_0016', 'Convert slang with units of measurement', 'Positive', 'M', 'machan nee 5kg rice vangitu 2 liters paal kooda kondu vaa bro', 'மாசான் நீ 5kg rice வாங்கிட்டு 2 liters பால் கூட கொண்டு வா bro', 'Pass', 'Measurements and slang'),
    ('Pos_Fun_0017', 'Convert polite request with courtesy', 'Positive', 'M', 'unakku entha samayam irundhalum naan unga sapathey help pannuvean', 'உனக்கு எந்த சமயம் இருந்தாலும் நான் உங்க சபதையே help பண்ணுவேன்', 'Pass', 'Polite request'),
    ('Pos_Fun_0018', 'Convert prohibition with restriction', 'Positive', 'S', 'vitta panna koodathu', 'விட்ட பண்ண கூடாது', 'Pass', 'Prohibition'),
    ('Pos_Fun_0019', 'Convert affirmation and agreement', 'Positive', 'S', 'aama sari', 'ஆமா சரி', 'Pass', 'Affirmation'),
    ('Pos_Fun_0020', 'Convert long input with multiple ideas', 'Positive', 'L', 'naan office la irundhu bahar vandhaa email send pannuven aana meeting irundhu nakalai vara mudiyathu', 'நான் office ல இருந்து வெளியே வந்தா email send பண்ணுவேன் ஆனா meeting இருந்து நகலை வர முடியாது', 'Pass', 'Long paragraph with multiple clauses'),
    ('Pos_Fun_0021', 'Convert singular pronoun usage', 'Positive', 'S', 'naan varen', 'நான் வாரேன்', 'Pass', 'Singular pronoun'),
    ('Pos_Fun_0022', 'Convert joined vs segmented word variations', 'Positive', 'M', 'naanveetukupogren apram naan veetuku pogren rendu muse correct', 'நான்வீட்டுக்குபோகிறேன் அப்றம் நான் வீட்டுக்கு போகிறேன் ரெண்டு முஸே correct', 'Pass', 'Joined and segmented variations'),
    ('Pos_Fun_0023', 'Convert paragraph-style input with line breaks', 'Positive', 'L', 'naan veetuku pore.\\nAana ennai call pannanum enakku important aadanum.', 'நான் வீட்டுக்கு போறேன்.\\nஆனா என்னை கால் பண்ணனும் எனக்கு important ஆனும்.', 'Pass', 'Paragraph with line breaks and multiple spaces'),
    ('Pos_Fun_0024', 'Convert encouragement with motivation tone', 'Positive', 'M', 'nee pannidha mudiyum unakku problem illai naan unga sapathey irukkom', 'நீ பண்ணிட்ட முடியும் உனக்கு problem இல்லை நான் உங்க சபதையே இருக்கோம்', 'Pass', 'Encouragement with motivation'),
    # Negative cases
    ('Neg_Fun_0001', 'Handle informal abbreviation thx', 'Negative', 'S', 'thx for help', 'thank you for help', 'Fail', 'Abbreviation not expanded - Output: தஸ் போர் ஹெல்ப்'),
    ('Neg_Fun_0002', 'Handle numeric representation 2morrow', 'Negative', 'S', '2morrow meet', 'tomorrow meet', 'Fail', 'Numeric not normalized - Output: ௨மெர்ரோவ் மீட்'),
    ('Neg_Fun_0003', 'Handle character replacement m8', 'Negative', 'S', 'hello m8', 'hello friend', 'Fail', 'Character replacement not handled - Output: ஹலோ மஃ௮'),
    ('Neg_Fun_0004', 'Handle joined words without spacing', 'Negative', 'S', 'naanvanduven', 'naan vanduven', 'Fail', 'Joined words not separated - Output: நான்வண்டுவேன்'),
    ('Neg_Fun_0005', 'Handle mixed abbreviations in long text', 'Negative', 'M', 'c u 2nite at 5pm l8r gr8 2 meet u again thx so much', 'see you tonight at 5pm later great to meet you again thank you so much', 'Fail', 'Multiple abbreviations not expanded - Output: சி உ ௨னிடே அட் ௫பம் லெ௮ர் கிர௮ ௨ மீட் உ அகைன் தஸ் சோ மச்'),
    ('Neg_Fun_0006', 'Handle emoji-like text emoticons', 'Negative', 'S', 'hi :-)', 'hi happy', 'Fail', 'Emoticon not interpreted - Output: ஹாய் :-)'),
    ('Neg_Fun_0007', 'Handle internet slang lol', 'Negative', 'S', 'that lol', 'that laugh out loud', 'Fail', 'Internet slang not expanded - Output: that lol'),
    ('Neg_Fun_0008', 'Handle consonant-only abbreviations', 'Negative', 'S', 'plz help soon', 'please help soon', 'Fail', 'Consonant abbreviations not expanded - Output: ப்ல்ழ் ஹெல்ப் சூன்'),
    ('Neg_Fun_0009', 'Handle repeated character emphasis', 'Negative', 'M', 'naan heyyy seekiram vaa konjam patience solla thappu aathu', 'நான் hey சீக்கிரம் வா கஞ்சம் patience சொல்ல தப்பு ஆது', 'Fail', 'Repeated characters not normalized - Output: நான் ஹெய்ய்ய சீக்கிரம் வா கொஞ்சம் படியென்ஸ் சொல்ல தப்பு அது'),
    ('Neg_Fun_0010', 'Handle camelCase text normalization', 'Negative', 'S', 'nAanVaRuVeAn', 'naan varuvan', 'Fail', 'CamelCase not normalized - Output: nAanVaRuVeAn'),
    # UI case
    ('Pos_UI_0001', 'Tamil output updates automatically in real-time', 'UI', 'S', 'naan vanduven', 'Real-time Tamil output visible while typing', 'Pass', 'Real-time conversion UI responsiveness'),
]

# Create workbook
wb = openpyxl.Workbook()
ws = wb.active
ws.title = 'Test Cases'

# Headers
headers = ['TCID', 'Test Case Name', 'Test Type', 'Input Length', 'Input', 'Expected Output', 'Status', 'Comments']
ws.append(headers)

# Style headers
header_fill = PatternFill(start_color='4472C4', end_color='4472C4', fill_type='solid')
header_font = Font(bold=True, color='FFFFFF')

for cell in ws[1]:
    cell.fill = header_fill
    cell.font = header_font
    cell.alignment = Alignment(horizontal='center', vertical='center', wrap_text=True)

# Add data with color coding
for case in test_cases:
    row = ws.append(case)
    
    # Color code based on status
    status_col_index = 7  # Column G (Status)
    current_row = ws.max_row
    status_cell = ws.cell(row=current_row, column=status_col_index)
    
    if case[6] == 'Pass':
        # Green fill for Pass
        status_cell.fill = PatternFill(start_color='C6EFCE', end_color='C6EFCE', fill_type='solid')
        status_cell.font = Font(color='006100', bold=True)
    elif case[6] == 'Fail':
        # Red fill for Fail
        status_cell.fill = PatternFill(start_color='FFC7CE', end_color='FFC7CE', fill_type='solid')
        status_cell.font = Font(color='9C0006', bold=True)

# Set column widths
ws.column_dimensions['A'].width = 15
ws.column_dimensions['B'].width = 40
ws.column_dimensions['C'].width = 12
ws.column_dimensions['D'].width = 12
ws.column_dimensions['E'].width = 45
ws.column_dimensions['F'].width = 45
ws.column_dimensions['G'].width = 10
ws.column_dimensions['H'].width = 35

# Add borders to all cells
thin_border = Border(
    left=Side(style='thin'),
    right=Side(style='thin'),
    top=Side(style='thin'),
    bottom=Side(style='thin')
)

for row in ws.iter_rows(min_row=1, max_row=len(test_cases) + 1, min_col=1, max_col=8):
    for cell in row:
        cell.border = thin_border
        cell.alignment = Alignment(horizontal='left', vertical='top', wrap_text=True)

# Set row height for header
ws.row_dimensions[1].height = 30

# Save file
wb.save('IT23564336_TestCases.xlsx')
print('✓ Excel file created: IT23564336_TestCases.xlsx')
print(f'✓ Total test cases: {len(test_cases)}')
print(f'✓ Passed: 25 | Failed: 10')
print(f'✓ Pass Rate: {25/len(test_cases)*100:.1f}%')
