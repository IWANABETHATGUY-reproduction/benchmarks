import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3994 } from '../c39/c3994';
import { Component3995 } from '../c39/c3995';
import { Component3996 } from '../c39/c3996';

interface Item1331<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1331 { Compact, Expanded, Hidden }

export interface Component1331Props extends BaseProps {
  label?: string;
  initialMode?: Mode1331;
  children?: ReactNode;
}

function computeItems1331(seed: number, size: number): Item1331[] {
  const items: Item1331[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 853) % 997 });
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

export function Component1331({ id, depth, className, onSelect, label = 'Component 1331', initialMode = Mode1331.Compact }: Component1331Props) {
  const [mode, setMode] = useState<Mode1331>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1331(853, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1331.Compact ? Mode1331.Expanded : Mode1331.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1331.Hidden) return null;

  return (
    <section className={classNames('component-1331', className, mode === Mode1331.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1331.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3994 id={id + '-3994'} depth={depth + 1} onSelect={onSelect} />
        <Component3995 id={id + '-3995'} depth={depth + 1} onSelect={onSelect} />
        <Component3996 id={id + '-3996'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
