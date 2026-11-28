import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component592 } from '../c5/c592';
import { Component593 } from '../c5/c593';
import { Component594 } from '../c5/c594';

interface Item197<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode197 { Compact, Expanded, Hidden }

export interface Component197Props extends BaseProps {
  label?: string;
  initialMode?: Mode197;
  children?: ReactNode;
}

function computeItems197(seed: number, size: number): Item197[] {
  const items: Item197[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 998) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component197({ id, depth, className, onSelect, label = 'Component 197', initialMode = Mode197.Compact }: Component197Props) {
  const [mode, setMode] = useState<Mode197>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems197(998, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode197.Compact ? Mode197.Expanded : Mode197.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode197.Hidden) return null;

  return (
    <section className={classNames('component-197', className, mode === Mode197.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode197.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component592 id={id + '-592'} depth={depth + 1} onSelect={onSelect} />
        <Component593 id={id + '-593'} depth={depth + 1} onSelect={onSelect} />
        <Component594 id={id + '-594'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
