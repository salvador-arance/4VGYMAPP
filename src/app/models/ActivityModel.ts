import { ActivityTypeModel } from './ActivityTypeModel';
import { MonitorModel } from './MonitorModel';

export class ActivityModel {

    id: number;
    activity_type: ActivityTypeModel;
    monitors: MonitorModel[];
    date_start: string;
    date_end: string;

    constructor(id: number, activityType: ActivityTypeModel, monitors: MonitorModel[], dateStart: string, dateEnd: string) {
        this.id = id;
        this.activity_type = activityType;
        this.monitors = monitors;
        this.date_start = dateStart;
        this.date_end = dateEnd;
    }
}
