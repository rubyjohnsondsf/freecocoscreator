import RunningSystem from "../System/RunningSystem";

export const PauseController = (target: any, name: string, descriptor: PropertyDescriptor) => {
    const oldValue = descriptor.value;

    descriptor.value = function (...args: any[]) {
        if (RunningSystem.getPauseStatus()) return;
        return oldValue.apply(this, args);
    }
}