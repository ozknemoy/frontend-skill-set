import Excel from 'exceljs';
import * as fs from 'fs';
import { QuestionAndAnswerItem } from './src/app/interfaces';

const extractTextFromCell = (row: Excel.Row, index: number): string | undefined => {
  return row.getCell(index).value?.toString()?.trim();
};

async function parseExcelToQnA(filePath: string): Promise<QuestionAndAnswerItem[]> {
  const workbook = new Excel.Workbook();
  const result: QuestionAndAnswerItem[] = [];

  try {
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.worksheets[0];

    worksheet.eachRow((row, rowNumber) => {
      // Пропускаем заголовок
      if (rowNumber === 1) return;

      const topic = extractTextFromCell(row, 2);
      const question = extractTextFromCell(row, 3);
      const answer = extractTextFromCell(row, 9);

      if (answer) {
        result.push({
          topic,
          question,
          answer,
        });
      }
    });

    return result;
  } catch (error) {
    console.error('Ошибка при парсинге Excel:', error);
    throw error;
  }
}

class ExcelParser {
  static async parseQnAFromExcel(
    inputPath: string,
    outputPath?: string,
  ): Promise<QuestionAndAnswerItem[]> {
    console.log(`Чтение файла: ${inputPath}`);

    const qnaData = await parseExcelToQnA(inputPath);

    if (outputPath) {
      fs.writeFileSync(outputPath, JSON.stringify(qnaData, null, 2));
      console.log(`JSON сохранен в: ${outputPath}`);
    }

    return qnaData;
  }

  static async printStats(data: QuestionAndAnswerItem[]): Promise<void> {
    console.log('\n=== Статистика ===');
    console.log(`Всего записей: ${data.length}`);
    console.log(`Примеры:`);

    data.slice(0, 3).forEach((item, index) => {
      console.log(`${index + 1}. Топик: ${(item.topic ?? '').substring(0, 50)}...`);
      console.log(`${index + 1}. Вопрос: ${(item.question ?? '').substring(0, 50)}...`);
      console.log(`   Ответ: ${(item.answer ?? '').substring(0, 50)}...`);
    });
  }
}

(async () => {
  try {
    const data = await ExcelParser.parseQnAFromExcel(
      './typescript skill set.xlsx',
      'qna-output.json',
    );

    await ExcelParser.printStats(data);
  } catch (error) {
    console.error('Фатальная ошибка:', error);
  }
})();
