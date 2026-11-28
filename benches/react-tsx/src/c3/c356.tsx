import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1069 } from '../c10/c1069';
import { Component1070 } from '../c10/c1070';
import { Component1071 } from '../c10/c1071';

interface Item356<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode356 { Compact, Expanded, Hidden }

export interface Component356Props extends BaseProps {
  label?: string;
  initialMode?: Mode356;
  children?: ReactNode;
}

function computeItems356(seed: number, size: number): Item356[] {
  const items: Item356[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 808) % 997 });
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

export function Component356({ id, depth, className, onSelect, label = 'Component 356', initialMode = Mode356.Compact }: Component356Props) {
  const [mode, setMode] = useState<Mode356>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems356(808, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode356.Compact ? Mode356.Expanded : Mode356.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode356.Hidden) return null;

  return (
    <section className={classNames('component-356', className, mode === Mode356.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode356.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1069 id={id + '-1069'} depth={depth + 1} onSelect={onSelect} />
        <Component1070 id={id + '-1070'} depth={depth + 1} onSelect={onSelect} />
        <Component1071 id={id + '-1071'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
