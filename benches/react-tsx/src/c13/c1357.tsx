import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4072 } from '../c40/c4072';
import { Component4073 } from '../c40/c4073';
import { Component4074 } from '../c40/c4074';

interface Item1357<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1357 { Compact, Expanded, Hidden }

export interface Component1357Props extends BaseProps {
  label?: string;
  initialMode?: Mode1357;
  children?: ReactNode;
}

function computeItems1357(seed: number, size: number): Item1357[] {
  const items: Item1357[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 565) % 997 });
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

export function Component1357({ id, depth, className, onSelect, label = 'Component 1357', initialMode = Mode1357.Compact }: Component1357Props) {
  const [mode, setMode] = useState<Mode1357>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1357(565, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1357.Compact ? Mode1357.Expanded : Mode1357.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1357.Hidden) return null;

  return (
    <section className={classNames('component-1357', className, mode === Mode1357.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1357.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4072 id={id + '-4072'} depth={depth + 1} onSelect={onSelect} />
        <Component4073 id={id + '-4073'} depth={depth + 1} onSelect={onSelect} />
        <Component4074 id={id + '-4074'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
