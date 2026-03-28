import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
  public getHello(): string {
    return 'wow';
  }
  public introduce(): string {
    return 'my name is jerry';
  }
  public modifyDetail(): string {
    return 'successfully modified';
  }
}
 