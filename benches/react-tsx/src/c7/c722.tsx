import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2167 } from '../c21/c2167';
import { Component2168 } from '../c21/c2168';
import { Component2169 } from '../c21/c2169';

interface Item722<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode722 { Compact, Expanded, Hidden }

export interface Component722Props extends BaseProps {
  label?: string;
  initialMode?: Mode722;
  children?: ReactNode;
}

function computeItems722(seed: number, size: number): Item722[] {
  const items: Item722[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 758) % 997 });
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

export function Component722({ id, depth, className, onSelect, label = 'Component 722', initialMode = Mode722.Compact }: Component722Props) {
  const [mode, setMode] = useState<Mode722>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems722(758, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode722.Compact ? Mode722.Expanded : Mode722.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode722.Hidden) return null;

  return (
    <section className={classNames('component-722', className, mode === Mode722.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode722.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2167 id={id + '-2167'} depth={depth + 1} onSelect={onSelect} />
        <Component2168 id={id + '-2168'} depth={depth + 1} onSelect={onSelect} />
        <Component2169 id={id + '-2169'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
