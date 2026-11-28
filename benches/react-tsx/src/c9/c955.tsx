import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2866 } from '../c28/c2866';
import { Component2867 } from '../c28/c2867';
import { Component2868 } from '../c28/c2868';

interface Item955<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode955 { Compact, Expanded, Hidden }

export interface Component955Props extends BaseProps {
  label?: string;
  initialMode?: Mode955;
  children?: ReactNode;
}

function computeItems955(seed: number, size: number): Item955[] {
  const items: Item955[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 855) % 997 });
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

export function Component955({ id, depth, className, onSelect, label = 'Component 955', initialMode = Mode955.Compact }: Component955Props) {
  const [mode, setMode] = useState<Mode955>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems955(855, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode955.Compact ? Mode955.Expanded : Mode955.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode955.Hidden) return null;

  return (
    <section className={classNames('component-955', className, mode === Mode955.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode955.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2866 id={id + '-2866'} depth={depth + 1} onSelect={onSelect} />
        <Component2867 id={id + '-2867'} depth={depth + 1} onSelect={onSelect} />
        <Component2868 id={id + '-2868'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
