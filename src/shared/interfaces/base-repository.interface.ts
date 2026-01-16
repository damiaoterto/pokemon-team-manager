export interface BaseRepository<R = unknown> {
  findById(id: string): Promise<R | null>;
  findAll(): Promise<R[]>;
  save(data: R): Promise<void>;
  update(id: string, data: Partial<R>): Promise<void>;
  delete(id: string): Promise<void>;
}
