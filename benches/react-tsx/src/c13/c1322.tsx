import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3967 } from '../c39/c3967';
import { Component3968 } from '../c39/c3968';
import { Component3969 } from '../c39/c3969';

interface Item1322<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1322 { Compact, Expanded, Hidden }

export interface Component1322Props extends BaseProps {
  label?: string;
  initialMode?: Mode1322;
  children?: ReactNode;
}

function computeItems1322(seed: number, size: number): Item1322[] {
  const items: Item1322[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 276) % 997 });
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

export function Component1322({ id, depth, className, onSelect, label = 'Component 1322', initialMode = Mode1322.Compact }: Component1322Props) {
  const [mode, setMode] = useState<Mode1322>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1322(276, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1322.Compact ? Mode1322.Expanded : Mode1322.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1322.Hidden) return null;

  return (
    <section className={classNames('component-1322', className, mode === Mode1322.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1322.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3967 id={id + '-3967'} depth={depth + 1} onSelect={onSelect} />
        <Component3968 id={id + '-3968'} depth={depth + 1} onSelect={onSelect} />
        <Component3969 id={id + '-3969'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
