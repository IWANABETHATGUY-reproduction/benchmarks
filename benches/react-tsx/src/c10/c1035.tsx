import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3106 } from '../c31/c3106';
import { Component3107 } from '../c31/c3107';
import { Component3108 } from '../c31/c3108';

interface Item1035<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1035 { Compact, Expanded, Hidden }

export interface Component1035Props extends BaseProps {
  label?: string;
  initialMode?: Mode1035;
  children?: ReactNode;
}

function computeItems1035(seed: number, size: number): Item1035[] {
  const items: Item1035[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 997) % 997 });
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

export function Component1035({ id, depth, className, onSelect, label = 'Component 1035', initialMode = Mode1035.Compact }: Component1035Props) {
  const [mode, setMode] = useState<Mode1035>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1035(997, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1035.Compact ? Mode1035.Expanded : Mode1035.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1035.Hidden) return null;

  return (
    <section className={classNames('component-1035', className, mode === Mode1035.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1035.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3106 id={id + '-3106'} depth={depth + 1} onSelect={onSelect} />
        <Component3107 id={id + '-3107'} depth={depth + 1} onSelect={onSelect} />
        <Component3108 id={id + '-3108'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
