import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component85 } from './c85';
import { Component86 } from './c86';
import { Component87 } from './c87';

interface Item28<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode28 { Compact, Expanded, Hidden }

export interface Component28Props extends BaseProps {
  label?: string;
  initialMode?: Mode28;
  children?: ReactNode;
}

function computeItems28(seed: number, size: number): Item28[] {
  const items: Item28[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 658) % 997 });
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

export function Component28({ id, depth, className, onSelect, label = 'Component 28', initialMode = Mode28.Compact }: Component28Props) {
  const [mode, setMode] = useState<Mode28>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems28(658, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode28.Compact ? Mode28.Expanded : Mode28.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode28.Hidden) return null;

  return (
    <section className={classNames('component-28', className, mode === Mode28.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode28.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component85 id={id + '-85'} depth={depth + 1} onSelect={onSelect} />
        <Component86 id={id + '-86'} depth={depth + 1} onSelect={onSelect} />
        <Component87 id={id + '-87'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
