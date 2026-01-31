export interface TestCase {
  tcId: string;
  name: string;
  inputLengthType: 'S' | 'M' | 'L';
  input: string;
  expectedOutput: string;
}

export const POSITIVE_TEST_CASES: TestCase[] = [
  {
    tcId: 'Pos_Fun_0001',
    name: 'Convert simple present tense sentence',
    inputLengthType: 'S',
    input: 'naan veetuku porean',
    expectedOutput: 'நான் வீட்டுக்கு போறேன்'
  },
  {
    tcId: 'Pos_Fun_0002',
    name: 'Convert compound sentence with conjunction aana',
    inputLengthType: 'M',
    input: 'naan veetuku pore aana ennai seekiram call pannanum nee',
    expectedOutput: 'நான் வீட்டுக்கு போறேன் ஆனா என்னை சீக்கிரம் கால் பண்ணனும் நீ'
  },
  {
    tcId: 'Pos_Fun_0003',
    name: 'Convert short request phrase',
    inputLengthType: 'S',
    input: 'thayavu seida konjam help kudu',
    expectedOutput: 'தயாவு செய்த கஞ்சம் help குடு'
  },
  {
    tcId: 'Pos_Fun_0004',
    name: 'Convert interrogative question form',
    inputLengthType: 'S',
    input: 'nee epdi irukke?',
    expectedOutput: 'நீ எப்டி இருக்க?'
  },
  {
    tcId: 'Pos_Fun_0005',
    name: 'Convert command and imperative sentence',
    inputLengthType: 'S',
    input: 'seekiram vaa',
    expectedOutput: 'சீக்கிரம் வா'
  },
  {
    tcId: 'Pos_Fun_0006',
    name: 'Convert past tense expression',
    inputLengthType: 'S',
    input: 'naan poittean nethu',
    expectedOutput: 'நான் போட்டேன் நெது'
  },
  {
    tcId: 'Pos_Fun_0007',
    name: 'Convert future tense sentence',
    inputLengthType: 'S',
    input: 'naan naalaikku varuvean',
    expectedOutput: 'நான் நாளைக்கு வருவேன்'
  },
  {
    tcId: 'Pos_Fun_0008',
    name: 'Convert negative form expression',
    inputLengthType: 'S',
    input: 'nee pannala',
    expectedOutput: 'நீ பண்ணல'
  },
  {
    tcId: 'Pos_Fun_0009',
    name: 'Convert common greeting expression',
    inputLengthType: 'S',
    input: 'vanakkam!',
    expectedOutput: 'வணக்கம்!'
  },
  {
    tcId: 'Pos_Fun_0010',
    name: 'Convert plural pronoun with verb agreement',
    inputLengthType: 'S',
    input: 'naanga varuvom',
    expectedOutput: 'நாங்க வருவோம்'
  },
  {
    tcId: 'Pos_Fun_0011',
    name: 'Convert complex sentence with condition',
    inputLengthType: 'M',
    input: 'nee vanthaa ennai call panni enakku important aadanum nee',
    expectedOutput: 'நீ வந்தா என்னை கால் பண்ணி எனக்கு important ஆனும் நீ'
  },
  {
    tcId: 'Pos_Fun_0012',
    name: 'Convert mixed Thanglish with places and brands preserved',
    inputLengthType: 'M',
    input: 'naan Chennai la McDonald\'s ku poren apram email send pannuven Google office irundhu',
    expectedOutput: 'நான் Chennai ல McDonald\'s கு போறேன் அப்றம் email send பண்ணுவேன் Google office இருந்து'
  },
  {
    tcId: 'Pos_Fun_0013',
    name: 'Convert repeated word expression for emphasis',
    inputLengthType: 'M',
    input: 'seekiram seekiram vaa office la work irundhu night 9 clock varaikum stay pannanum',
    expectedOutput: 'சீக்கிரம் சீக்கிரம் வா office ல work இருந்து night 9 clock வரைக்கும் stay பண்ணனும்'
  },
  {
    tcId: 'Pos_Fun_0014',
    name: 'Convert sentence with English abbreviations',
    inputLengthType: 'S',
    input: 'naan Dr. Kumar kitta poi ASAP varuvean',
    expectedOutput: 'நான் Dr. Kumar கிட்ட போய் ASAP வருவேன்'
  },
  {
    tcId: 'Pos_Fun_0015',
    name: 'Convert sentence with date, time and currency formats',
    inputLengthType: 'M',
    input: 'meeting 15/01/2026 kulla morning 10:30 AM ku naan Rs 500 kudukkanum',
    expectedOutput: 'meeting 15/01/2026 கூல்ல morning 10:30 AM கு நான் Rs 500 குடுக்கனும்'
  },
  {
    tcId: 'Pos_Fun_0016',
    name: 'Convert slang with units of measurement',
    inputLengthType: 'M',
    input: 'machan nee 5kg rice vangitu 2 liters paal kooda kondu vaa bro',
    expectedOutput: 'மாசான் நீ 5kg rice வாங்கிட்டு 2 liters பால் கூட கொண்டு வா bro'
  },
  {
    tcId: 'Pos_Fun_0017',
    name: 'Convert polite request with courtesy',
    inputLengthType: 'M',
    input: 'unakku entha samayam irundhalum naan unga sapathey help pannuvean',
    expectedOutput: 'உனக்கு எந்த சமயம் இருந்தாலும் நான் உங்க சபதையே help பண்ணுவேன்'
  },
  {
    tcId: 'Pos_Fun_0018',
    name: 'Convert prohibition with restriction',
    inputLengthType: 'S',
    input: 'vitta panna koodathu',
    expectedOutput: 'விட்ட பண்ண கூடாது'
  },
  {
    tcId: 'Pos_Fun_0019',
    name: 'Convert affirmation and agreement',
    inputLengthType: 'S',
    input: 'aama sari',
    expectedOutput: 'ஆமா சரி'
  },
  {
    tcId: 'Pos_Fun_0020',
    name: 'Convert long input with multiple ideas and clauses',
    inputLengthType: 'L',
    input: 'naan office la irundhu bahar vandhaa email send pannuven aana meeting irundhu nakalai vara mudiyathu aana naalaikku sari aadanum conference room la ennai expect pannidha vaendum',
    expectedOutput: 'நான் office ல இருந்து வெளியே வந்தா email send பண்ணுவேன் ஆனா meeting இருந்து நகலை வர முடியாது ஆனா நாளைக்கு சரி ஆனும் conference room ல என்னை expect பண்ணிட்ட வேண்டும்'
  },
  {
    tcId: 'Pos_Fun_0021',
    name: 'Convert singular pronoun usage',
    inputLengthType: 'S',
    input: 'naan varen',
    expectedOutput: 'நான் வாரேன்'
  },
  {
    tcId: 'Pos_Fun_0022',
    name: 'Convert joined vs segmented word variations',
    inputLengthType: 'M',
    input: 'naanveetukupogren apram naan veetuku pogren rendu muse correct',
    expectedOutput: 'நான்வீட்டுக்குபோகிறேன் அப்றம் நான் வீட்டுக்கு போகிறேன் ரெண்டு முஸே correct'
  },
  {
    tcId: 'Pos_Fun_0023',
    name: 'Convert paragraph-style input with line breaks and multiple spaces',
    inputLengthType: 'L',
    input: 'naan veetuku pore.\n\nAana ennai call pannanum  enakku  important aadanum.\n\nNaalaikku meeting irukku.',
    expectedOutput: 'நான் வீட்டுக்கு போறேன்.\n\nஆனா என்னை கால் பண்ணனும்  எனக்கு  important ஆனும்.\n\nநாளைக்கு meeting இருக்கு.'
  },
  {
    tcId: 'Pos_Fun_0024',
    name: 'Convert encouragement with motivation tone',
    inputLengthType: 'M',
    input: 'nee pannidha mudiyum unakku problem illai naan unga sapathey irukkom',
    expectedOutput: 'நீ பண்ணிட்ட முடியும் உனக்கு problem இல்லை நான் உங்க சபதையே இருக்கோம்'
  }
];

// Negative Functional Test Cases (10 cases)
export const NEGATIVE_TEST_CASES: TestCase[] = [
  {
    tcId: 'Neg_Fun_0001',
    name: 'Handle joined words without spacing',
    inputLengthType: 'S',
    input: 'naanvanduven',
    expectedOutput: 'System processes without crashing'
  },
  {
    tcId: 'Neg_Fun_0002',
    name: 'Handle excessive punctuation',
    inputLengthType: 'S',
    input: 'hello!!!!! what?????',
    expectedOutput: 'System processes without crashing'
  },
  {
    tcId: 'Neg_Fun_0003',
    name: 'Handle mixed case text normalization',
    inputLengthType: 'S',
    input: 'nAanVaRuVeAn',
    expectedOutput: 'System processes without crashing'
  },
  {
    tcId: 'Neg_Fun_0004',
    name: 'Handle multiple empty lines',
    inputLengthType: 'M',
    input: 'naan vanduven\n\n\n\nedu padikku',
    expectedOutput: 'System processes without crashing'
  },
  {
    tcId: 'Neg_Fun_0005',
    name: 'Handle slang with special symbols',
    inputLengthType: 'S',
    input: 'oru thavaru @ 5pm ***',
    expectedOutput: 'System processes without crashing'
  },
  {
    tcId: 'Neg_Fun_0006',
    name: 'Handle incomplete words',
    inputLengthType: 'S',
    input: 'naa vand panen',
    expectedOutput: 'System provides partial transliteration'
  },
  {
    tcId: 'Neg_Fun_0007',
    name: 'Handle compressed words without vowels',
    inputLengthType: 'S',
    input: 'nn vnd pn',
    expectedOutput: 'System processes without crashing'
  },
  {
    tcId: 'Neg_Fun_0008',
    name: 'Handle numbers without unit separators',
    inputLengthType: 'S',
    input: '5000000 rupees',
    expectedOutput: 'System processes without crashing'
  },
  {
    tcId: 'Neg_Fun_0009',
    name: 'Handle very long joined paragraph',
    inputLengthType: 'L',
    input: 'naanvettukkuporenananaikaalpannumneevanamainaalaikvaravuvenananaikonduvabraayuvenanaidharuthanaimagathanaidhaangayaganavomananaiddheyalainaayiranuthanaivendivaavoanaikonduvaranthainvethukkaanaaikarana',
    expectedOutput: 'System processes without crashing'
  },
  {
    tcId: 'Neg_Fun_0010',
    name: 'Handle mixed Tamil and Thanglish without spacing',
    inputLengthType: 'M',
    input: 'naaanappuvannaiythanmeeyavarandhu',
    expectedOutput: 'System provides partial or unclear output'
  }
];

// UI Test Case
export const UI_TEST_CASE: TestCase = {
  tcId: 'Pos_UI_0001',
  name: 'Tamil output updates automatically in real-time',
  inputLengthType: 'S',
  input: 'naan vanduven',
  expectedOutput: 'Tamil output should update automatically while typing: நான் வந்துவேன்'
};

// Helper function to get all test cases
export function getAllTestCases(): TestCase[] {
  return [...POSITIVE_TEST_CASES, ...NEGATIVE_TEST_CASES, UI_TEST_CASE];
}

// Helper function to get test cases by status
// Helper function to get test cases by input length type

