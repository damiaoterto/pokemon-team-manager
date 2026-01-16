export interface BaseRepository<R = unknown> {
  findById(id: string): Promise<R | null>;
  findAll(): Promise<R[]>;
  save(data: R): Promise<void>;
}
