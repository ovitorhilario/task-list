import useTaskStore from '@/stores/useTaskStore';
import { FlatList, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import TaskCard from './TaskCard';
import { Typography } from '../Typography';
import { Task, TaskFilter } from '@/types/task';
import { isSameDay } from 'date-fns';
import { useCallback } from 'react';

export interface TaskSectionProps {
	filter: TaskFilter;
	selectedDate: Date;
	multiSelectTasks: string[];
	onLongPress: (taskId: string) => void;
	onPress: (taskId: string) => void;
}

export function TaskSection({
	filter,
	selectedDate,
	multiSelectTasks,
	onLongPress,
	onPress
}: TaskSectionProps) {
	const getSortedTasks = useTaskStore(s => s.getSortedTasks);

	const filteredTasks = getSortedTasks('asc').filter(task => {
		if (selectedDate && task.scheduledAt !== null) {
			// If a date is selected, filter tasks by scheduledAt
			if (!isSameDay(task.scheduledAt, selectedDate)) {
				return false;
			}
		}
		if (filter === 'all') {
			return true;
		}
		if (filter === 'pending') {
			return !task.completedAt;
		}
		if (filter === 'completed') {
			return !!task.completedAt;
		}
		return false;
	});

	const renderItem = useCallback(({ item }: { item: Task }) => (
		<TaskCard 
			task={item} 
			isSelected={multiSelectTasks.includes(item.id) || false}
			multiSelect={multiSelectTasks.length > 0}
			onPress={onPress}
			onLongPress={onLongPress}
		/>
	), [multiSelectTasks, onPress, onLongPress]);

	return (
		<View style={styles.section}>
			<FlatList 
				data={filteredTasks}
				keyExtractor={(item) => item.id}
				renderItem={renderItem}
				showsVerticalScrollIndicator={false}
				contentContainerStyle={styles.contentContainer}
				initialNumToRender={20}
				maxToRenderPerBatch={15}
				removeClippedSubviews={true}
				ListEmptyComponent={() => (
					<View style={styles.emptyContainer}>
						<Typography size='sm'>Nenhuma tarefa encontrada.</Typography>
					</View>
				)}
			/>
		</View>
	);
}

const styles = StyleSheet.create((theme, rt) => ({
	section: {
		flex: 1,
		paddingTop: theme.gap(2),
		paddingVertical: theme.gap(3),
		paddingHorizontal: theme.gap(2),
		gap: theme.gap(1),
	},
	emptyContainer: {
		padding: theme.gap(2),
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: theme.colors.muted,
		borderRadius: 16,
		marginTop: theme.gap(2),
	},
	contentContainer: {
		gap: theme.gap(1),
		paddingBottom: rt.insets.bottom + 400, // Adjust for bottom inset
	}
}));