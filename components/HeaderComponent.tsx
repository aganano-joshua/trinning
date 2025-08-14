import { View, Text } from 'react-native'
import React, { ReactNode } from 'react'

type HeaderComponentProps = {
    BackButton?: ReactNode;
    BackButtonLogic?: () => void;
    Title?: string;
    IsBackgroundColorActive?: boolean;
    IsBackTitleColorActive?: boolean;
    TitleColorActive?: string;
    BackgroundColor?: string;
    RightComponent?: ReactNode;
    RightComponentLogic?: () => void;
};

const HeaderComponent = (props: HeaderComponentProps) => {
    return (
        <View style={{ padding: 15, backgroundColor: props.IsBackgroundColorActive
            ? props.BackgroundColor || '#fff'
            : 'transparent', flexDirection: 'row', alignItems: 'center' }}>
            {props.BackButton && (
                <View onTouchEnd={props.BackButtonLogic} style={{ marginRight: 10 }}>
                    {props.BackButton}
                </View>
            )}
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: props.IsBackTitleColorActive ? props.TitleColorActive || '#000' : '' }}>
                {props.Title}
            </Text>
            {props.RightComponent && (
                <View onTouchEnd={props.RightComponentLogic} style={{ marginLeft: 'auto' }}>
                    {props.RightComponent}
                </View>
            )}
        </View>
    )
}

export default HeaderComponent