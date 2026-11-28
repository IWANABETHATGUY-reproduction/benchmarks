import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1156 } from '../c11/c1156';
import { Component1157 } from '../c11/c1157';
import { Component1158 } from '../c11/c1158';

interface Item385<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode385 { Compact, Expanded, Hidden }

export interface Component385Props extends BaseProps {
  label?: string;
  initialMode?: Mode385;
  children?: ReactNode;
}

function computeItems385(seed: number, size: number): Item385[] {
  const items: Item385[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 781) % 997 });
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

export function Component385({ id, depth, className, onSelect, label = 'Component 385', initialMode = Mode385.Compact }: Component385Props) {
  const [mode, setMode] = useState<Mode385>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems385(781, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode385.Compact ? Mode385.Expanded : Mode385.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode385.Hidden) return null;

  return (
    <section className={classNames('component-385', className, mode === Mode385.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode385.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1156 id={id + '-1156'} depth={depth + 1} onSelect={onSelect} />
        <Component1157 id={id + '-1157'} depth={depth + 1} onSelect={onSelect} />
        <Component1158 id={id + '-1158'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
