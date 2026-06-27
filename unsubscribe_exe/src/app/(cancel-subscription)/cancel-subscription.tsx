import { useState } from 'react';
import { Alert } from 'react-native';
import { router } from 'expo-router';
import EventOne_Preselection from '@/components/(level-2)/Event1_Preselection_Confirmshame';
import EventTwo_Misdirection from '@/components/(level-2)/Event2_Misdirection_TrickWording';
import EventThree_ClickFatigue from '@/components/(level-2)/Event3_ClickFatigue';
import FailPage from '@/components/(level-2)/FailEvent';

const CancelSubscriptionPage = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [hasFailed, setHasFailed] = useState(false);

    const triggerEventFailLevel = () => {
        setHasFailed(true);
    };

    if (hasFailed) {
        return <FailPage/>
    }

    if (currentStep === 1) {
        return <EventOne_Preselection 
                  onFail={triggerEventFailLevel} 
                  onSuccess={() => setCurrentStep(2)} 
               />;
    }

    if (currentStep === 2) {
        return <EventTwo_Misdirection 
                  onFail={triggerEventFailLevel} 
                  onSuccess={() => setCurrentStep(3)}
               />;
    }

    if (currentStep === 3) {
        return <EventThree_ClickFatigue 
                  onFail={triggerEventFailLevel} 
                  onSuccess={() => router.push('/level-3')} 
               />;
    }

}

export default CancelSubscriptionPage