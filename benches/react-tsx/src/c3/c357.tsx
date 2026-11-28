import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1072 } from '../c10/c1072';
import { Component1073 } from '../c10/c1073';
import { Component1074 } from '../c10/c1074';

interface Item357<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode357 { Compact, Expanded, Hidden }

export interface Component357Props extends BaseProps {
  label?: string;
  initialMode?: Mode357;
  children?: ReactNode;
}

function computeItems357(seed: number, size: number): Item357[] {
  const items: Item357[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 906) % 997 });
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

export function Component357({ id, depth, className, onSelect, label = 'Component 357', initialMode = Mode357.Compact }: Component357Props) {
  const [mode, setMode] = useState<Mode357>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems357(906, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode357.Compact ? Mode357.Expanded : Mode357.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode357.Hidden) return null;

  return (
    <section className={classNames('component-357', className, mode === Mode357.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode357.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1072 id={id + '-1072'} depth={depth + 1} onSelect={onSelect} />
        <Component1073 id={id + '-1073'} depth={depth + 1} onSelect={onSelect} />
        <Component1074 id={id + '-1074'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
