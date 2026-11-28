import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1147 } from '../c11/c1147';
import { Component1148 } from '../c11/c1148';
import { Component1149 } from '../c11/c1149';

interface Item382<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode382 { Compact, Expanded, Hidden }

export interface Component382Props extends BaseProps {
  label?: string;
  initialMode?: Mode382;
  children?: ReactNode;
}

function computeItems382(seed: number, size: number): Item382[] {
  const items: Item382[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 78) % 997 });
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

export function Component382({ id, depth, className, onSelect, label = 'Component 382', initialMode = Mode382.Compact }: Component382Props) {
  const [mode, setMode] = useState<Mode382>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems382(78, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode382.Compact ? Mode382.Expanded : Mode382.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode382.Hidden) return null;

  return (
    <section className={classNames('component-382', className, mode === Mode382.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode382.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1147 id={id + '-1147'} depth={depth + 1} onSelect={onSelect} />
        <Component1148 id={id + '-1148'} depth={depth + 1} onSelect={onSelect} />
        <Component1149 id={id + '-1149'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
