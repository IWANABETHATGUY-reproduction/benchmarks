import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component106 } from '../c1/c106';
import { Component107 } from '../c1/c107';
import { Component108 } from '../c1/c108';

interface Item35<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode35 { Compact, Expanded, Hidden }

export interface Component35Props extends BaseProps {
  label?: string;
  initialMode?: Mode35;
  children?: ReactNode;
}

function computeItems35(seed: number, size: number): Item35[] {
  const items: Item35[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 994) % 997 });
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

export function Component35({ id, depth, className, onSelect, label = 'Component 35', initialMode = Mode35.Compact }: Component35Props) {
  const [mode, setMode] = useState<Mode35>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems35(994, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode35.Compact ? Mode35.Expanded : Mode35.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode35.Hidden) return null;

  return (
    <section className={classNames('component-35', className, mode === Mode35.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode35.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component106 id={id + '-106'} depth={depth + 1} onSelect={onSelect} />
        <Component107 id={id + '-107'} depth={depth + 1} onSelect={onSelect} />
        <Component108 id={id + '-108'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
