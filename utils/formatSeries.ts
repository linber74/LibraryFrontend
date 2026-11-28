export function formatSeries(seriesName: string | null, seriesPartNumber: number | null): string{
      if (seriesName === null) {
        return "";
      } else if (seriesPartNumber === null) {
        return seriesName;
      } else {
        return seriesName + " #" + seriesPartNumber;
      }
}