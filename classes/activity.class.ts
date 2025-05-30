export default class Activity {
  day: string;
  title: string;
  description: string;
  speaker: string;
  location: string;
  time: string;

  constructor(
    day: string,
    title: string,
    description: string,
    speaker: string,
    location: string,
    time: string
  ) {
    this.day = day;
    this.title = title;
    this.description = description;
    this.speaker = speaker;
    this.location = location;
    this.time = time;
  }

  static fromJSON(json: any): Activity {
    return new Activity(
      json.day,
      json.title,
      json.description,
      json.speaker,
      json.location,
      json.time
    );
  }

  toJSON(): any {
    return {
      day: this.day,
      title: this.title,
      description: this.description,
      speaker: this.speaker,
      location: this.location,
      time: this.time,
    };
  }
}
