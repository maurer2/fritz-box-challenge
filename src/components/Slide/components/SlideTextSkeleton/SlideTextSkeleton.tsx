import { SlideTextSkeletonBar } from './SlideTextSkeleton.styles';

type SlideTextSkeletonProps = {
  label: string;
};

const SlideTextSkeleton = ({ label }: SlideTextSkeletonProps) => {
  const triggerAriaNotify = () => {
    document.ariaNotify?.(`Loading ${label} slide`, { priority: 'normal' });

    return () => {
      document.ariaNotify?.(`${label} slide has loaded`, { priority: 'normal' });
    };
  };

  return (
    <SlideTextSkeletonBar
      aria-hidden="true"
      ref={triggerAriaNotify}
    />
  );
};

export { SlideTextSkeleton };
