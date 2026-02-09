import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'sliceChunk' })
export class SliceChunkPipe implements PipeTransform {
  transform<T>(array: T[], chunkSize: number): T[][] {
    if (!array || array.length === 0 || chunkSize <= 0) return [];
    const chunks: T[][] = [];
    for (let i = 0; i < array.length; i += chunkSize) {
      chunks.push(array.slice(i, i + chunkSize));
    }
    return chunks;
  }
}
