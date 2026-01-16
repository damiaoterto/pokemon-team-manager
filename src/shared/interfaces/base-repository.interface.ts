export interface BaseRepository<R = unknown> {
  findById(id: string): Promise<R>;
  findAll(): Promise<R[]>;
}
