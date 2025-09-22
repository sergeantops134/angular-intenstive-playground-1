// actually should be in a separate file but just for convenience it's here
export interface ISophisticatedEntityData {
  someProp1: number;
  someProp2: number;
  someProp3: number;
  someProp4: number;
}

// no @Injectable
export class SophisticatedEntityModel {
  // no injections as there is no @Injectable!

  // lots of properties, both private and public
  private someProp1: number = 1;
  private someProp2: number = 2;
  private someProp3: number = 3;
  private someProp4: number = 4;
  private someProp5: number = 5;

  constructor(props: ISophisticatedEntityData) {
    this.someProp1 = props.someProp1;
    this.someProp2 = props.someProp2;
    this.someProp3 = props.someProp3;
    this.someProp4 = props.someProp4;
    this.someProp5 = props.someProp2 + props.someProp4 * 2;
  }

  // no complex business logic, just data transformation (like iin pipes)
  public getImportantInfo(): number {
    return (this.someProp1 + this.someProp2 + this.someProp3) / 3;
  }

  public setImportantInfo(value: number) {
    this.someProp1 = value;
    this.someProp3 = value % 2;
  }
}
